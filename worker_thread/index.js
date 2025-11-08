const express = require("express");
const app = express();
const port = 5000;
const { Worker } = require("worker_threads");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/blocker", (req, res) => {
  const worker = new Worker("./worker.js");
  worker.postMessage("startBlocking");
  worker.on("message", (data) => {
    res.send("Count runned successfully." + data);
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
