function errorHandler(err, req, res, next) {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
    }
  
    if (err.statusCode) {
      const resposta = { erro: err.message };
      if (err.detalhes) resposta.detalhes = err.detalhes;
      return res.status(err.statusCode).json(resposta);
    }
  
    console.error(err);
    return res.status(500).json({ erro: 'Erro interno do servidor' });
  }
  
  module.exports = errorHandler;