const express = require('express');
const notFound = require('./middlewares/notfound');
const errorHandler = require('./middlewares/errorhandler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API da Academia no ar',
    versao: '1.0.0',
  });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;