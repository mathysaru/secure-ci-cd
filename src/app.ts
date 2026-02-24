

import { exec } from "child_process";
const express = require('express');  
const app = express();
app.use(express.json());

// Command Injection Vulnerability
app.post("/run", (req, res) => {
  const command = req.body.command;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      res.send(err.message);
    }
    res.send(stdout);
  });
});

// Hardcoded Secret
const apiKey = "12345-SECRET-KEY";

app.listen(3000, () => {
  console.log("Server running on port 3000");
});