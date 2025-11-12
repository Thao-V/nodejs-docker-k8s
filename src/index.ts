import express from "express";
import os from "os";

const app = express();
const port = 5005;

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
app.get("/", (req, res) => {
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

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
