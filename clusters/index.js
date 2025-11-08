const express = require("express");
const path = require("path");
const cluster = require("cluster");
const os = require("os");

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;
  console.log(`Master ${process.pid} is running`);

  for (let i = 0; i < numCPUs; i++) { 
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died`);
  });
} else {
  const app = express();

  console.log(`Worker ${process.pid} started`);

  app.get("/", (req, res) => {
    res.send("Hello from worker!");
  });

  app.get("/loadTest", (req, res) => {
    let count = 0;
    for (let i = 0; i < 5000000; i++) {
      count += i;
    }
    return res.send(`Load test complete. Count: ${count}`);
  });

  app.listen(4000, () => {
    console.log("Server running on port 4000");
  });
}

// __dirname works automatically in CommonJS
console.log("Current directory:", __dirname);

// npx loadtest -n 1200 -c 400 -k http://127.0.01:4000/loadTest

