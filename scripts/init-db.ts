import mysql from 'mysql2/promise';

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'next_dynamic';

async function initDB() {
  try {
    // Create connection to MySQL (without selecting a database yet)
    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
    });

    console.log('✓ Connected to MySQL');

    // Create database if it doesn't exist
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
    console.log(`✓ Database "${DB_NAME}" ready`);

    // Switch to the database
    await connection.execute(`USE ${DB_NAME}`);

    // Create users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Users table ready');

    // Create admins table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Admins table ready');

    // Insert default admin if it doesn't exist
    const [rows]: any = await connection.execute(`SELECT * FROM admins WHERE email = 'admin@example.com'`);
    if (rows.length === 0) {
      await connection.execute(
        `INSERT INTO admins (name, email, password) VALUES (?, ?, ?)`,
        ['Admin', 'admin@example.com', 'admin123']
      );
      console.log('✓ Default admin account created (email: admin@example.com, password: admin123)');
    }

    await connection.end();
    console.log('\n✓ Database initialization complete!');
  } catch (err: any) {
    console.error('✗ Error:', err.message);
    process.exit(1);
  }
}

initDB();
