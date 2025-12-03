import express from "express";
import os from "os";
import mysql from "mysql2/promise";

const app = express();
const port = 5005;

// MySQL connection configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'mydb',
  port: parseInt(process.env.DB_PORT || '3306')
};

function getContainerInfo() {
  return {
    hostname: os.hostname(), 
    platform: os.platform(),
    arch: os.arch(), 
    uptime: `${Math.round(process.uptime())}s`,
    ip: getContainerIP()
  };
}

function getContainerIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]!) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "Unknown";
}

// Root route - show info
app.get("", (req: any, res: any) => {
  res.send(`
    <h2>Hello from CS425!</h2>
  `);
});
app.get("/info", (req: any, res: any) => {
  const info = getContainerInfo();
  res.send(`
    <h2>Hello from Node.js (TypeScript) inside Kubernetes!</h2>
    <p><b>Hostname (Pod name):</b> ${info.hostname}</p>
    <p><b>Container IP:</b> ${info.ip}</p>
    <p><b>Platform:</b> ${info.platform}</p>
    <p><b>Architecture:</b> ${info.arch}</p>
    <p><b>Uptime:</b> ${info.uptime}</p>
  `);
});

app.get("/connect-db", async (req: any, res: any) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    // Create table if not exists
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Insert sample data
    await connection.execute(`
      INSERT INTO users (name, email) 
      VALUES ('John Doe', 'john@example.com'), 
             ('Jane Smith', 'jane@example.com')
    `);
    
    // Query the inserted data
    const [rows] = await connection.execute('SELECT * FROM users');
    

    await connection.end();
    
    res.send(`
      <h2>Database Connection Successful!</h2>
      <p><b>Host:</b> ${dbConfig.host}</p>
      <p><b>Port:</b> ${dbConfig.port}</p>
      <p><b>Database:</b> ${dbConfig.database}</p>
      <p style="color: green;">✓ Table 'users' created (if not exists)</p>
      <p style="color: green;">✓ Sample data inserted</p>
      <h3>Users in Database:</h3>
      <pre>${JSON.stringify(rows, null, 2)}</pre>
    `);
  } catch (error: any) {
    res.status(500).send(`
      <h2>Database Connection Failed</h2>
      <p style="color: red;"><b>Error:</b> ${error.message}</p>
      <p><b>Attempted Host:</b> ${dbConfig.host}</p>
      <p><b>Attempted Port:</b> ${dbConfig.port}</p>
      <p><b>Attempted Database:</b> ${dbConfig.database}</p>
    `);
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
