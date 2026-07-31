require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ============================================
// API ENDPOINTS
// ============================================

// 1. Health Check & DB Status
app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'OK',
      database: 'Conectado a Supabase PostgreSQL',
      timestamp: result.rows[0].now
    });
  } catch (err) {
    res.status(500).json({ status: 'ERROR', message: err.message });
  }
});

// 2. Register Endpoint
app.post('/api/auth/register', async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  try {
    const existing = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'El correo electrónico ya está registrado' });
    }

    const newUser = await pool.query(
      'INSERT INTO users (name, email, phone, password, points, tier) VALUES ($1, $2, $3, $4, 100, $5) RETURNING id, name, email, phone, points, tier',
      [name, email, phone || '', password, 'Bronce 🥉']
    );

    res.status(201).json({
      message: '¡Usuario registrado con éxito! +100 Puntos de bienvenida.',
      user: newUser.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar usuario en la base de datos' });
  }
});

// 3. Login Endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Ingresa correo y contraseña' });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1 AND password = $2', [email, password]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const user = result.rows[0];
    delete user.password; // Do not return password hash/plain

    res.json({
      message: `¡Bienvenido de nuevo, ${user.name}!`,
      user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
});

// 4. Save Order Endpoint
app.post('/api/orders', async (req, res) => {
  const { customer_name, customer_email, customer_phone, items, total_price } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO orders (customer_name, customer_email, customer_phone, items, total_price) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [customer_name || 'Cliente', customer_email || '', customer_phone || '', JSON.stringify(items), total_price]
    );

    // Give points for order (e.g. 1 point per $1 spent)
    if (customer_email) {
      const ptsGained = Math.floor(parseFloat(total_price) || 0);
      await pool.query('UPDATE users SET points = points + $1 WHERE email = $2', [ptsGained, customer_email]);
    }

    res.status(201).json({
      message: 'Pedido guardado en la base de datos',
      order: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar pedido' });
  }
});

// 5. Get User Orders Endpoint
app.get('/api/orders/user/:email', async (req, res) => {
  const { email } = req.params;

  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE customer_email = $1 ORDER BY created_at DESC',
      [email]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener historial de compras' });
  }
});

// 6. Get User Profile Endpoint
app.get('/api/users/:email', async (req, res) => {
  const { email } = req.params;

  try {
    const result = await pool.query('SELECT id, name, email, phone, points, tier, favorite_item, created_at FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al consultar perfil' });
  }
});

// 7. Update User Points & Favorite Item
app.put('/api/users/:email/points', async (req, res) => {
  const { email } = req.params;
  const { points_to_add, favorite_item } = req.body;

  try {
    let query, params;
    if (favorite_item) {
      query = 'UPDATE users SET points = points + $1, favorite_item = $2 WHERE email = $3 RETURNING id, name, email, points, tier, favorite_item';
      params = [points_to_add || 0, favorite_item, email];
    } else {
      query = 'UPDATE users SET points = points + $1 WHERE email = $2 RETURNING id, name, email, points, tier, favorite_item';
      params = [points_to_add || 0, email];
    }
    const result = await pool.query(query, params);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    // Update tier based on points
    const pts = result.rows[0].points;
    let tier = 'Bronce 🥉';
    if (pts >= 500) tier = 'Plata 🥈';
    if (pts >= 1500) tier = 'Oro 🥇';
    if (pts >= 3000) tier = 'Diamante 💎';
    await pool.query('UPDATE users SET tier = $1 WHERE email = $2', [tier, email]);
    res.json({ ...result.rows[0], tier });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar puntos' });
  }
});

// Catch-all route to serve static files
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Servidor FuegoBurger activo en http://localhost:${PORT}`);
});
