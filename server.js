const express = require('express');
const crypto = require('crypto');
const app = express();

// FLAW 1: reflected cross-site scripting (user input written straight into the page)
app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

// FLAW 2: weak hash algorithm (md5)
app.get('/hash', (req, res) => {
  res.send(crypto.createHash('md5').update(req.query.p).digest('hex'));
});

// FLAW 3: path traversal (user chooses the file path)
app.get('/file', (req, res) => {
  res.sendFile(req.query.f);
});

app.listen(3000);
