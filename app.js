const express = require('express');
const app = express();


app.get('/', (req, res) => {
  res.redirect('/api/hello?from=redirect');
});

app.get('/api/hello', (req, res) => {
  const name = req.query.name || 'World';
  const from = req.query.from || 'direct request';
  if(from === 'redirect') {
    res.status(200).send( `Hello, ${name}! You were redirected here. use direct url <a href="/api/hello?name=${name}">here</a>`);
  } else {
    res.status(200).json({ message: `Hello, ${name}!` });
  }
});
  


module.exports = app;
