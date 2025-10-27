// app/test.js
// Simple test to ensure server starts and responds correctly

const http = require("http");
const { spawn } = require("child_process");

const serverProcess = spawn("node", ["server.js"], { cwd: __dirname });

setTimeout(() => {
  http.get("http://localhost:3000", (res) => {
    console.log("Response code:", res.statusCode);
    serverProcess.kill();
    if (res.statusCode === 200) {
      console.log("✅ Test passed!");
      process.exit(0);
    } else {
      console.error("❌ Test failed!");
      process.exit(1);
    }
  }).on("error", (err) => {
    console.error("❌ Server not responding:", err.message);
    serverProcess.kill();
    process.exit(1);
  });
}, 1000);
