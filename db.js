require('dotenv').config();
const { Pool } = require('pg');

// Supabase Connection Pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Required for Supabase cloud connections
  }
});

// Test connection and auto-initialize tables
async function initDb() {
  try {
    const client = await pool.connect();
    console.log('⚡ Conectado exitosamente a PostgreSQL / Supabase');

    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        phone VARCHAR(50),
        password VARCHAR(255) NOT NULL,
        points INT DEFAULT 100,
        tier VARCHAR(50) DEFAULT 'Bronce 🥉',
        favorite_item VARCHAR(200) DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    // Add favorite_item column if not exists (for existing DBs)
    await client.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS favorite_item VARCHAR(200) DEFAULT NULL;`);

    // Create orders table
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        customer_name VARCHAR(100),
        customer_email VARCHAR(150),
        customer_phone VARCHAR(50),
        items JSONB NOT NULL,
        total_price NUMERIC(10, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'Pendiente',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_email VARCHAR(150);
    `);

    console.log('✅ Tablas de la Base de Datos verificadas/creadas correctamente.');
    client.release();
  } catch (err) {
    console.error('❌ Error al conectar o inicializar la base de datos:', err.message);
  }
}

initDb();

module.exports = pool;
