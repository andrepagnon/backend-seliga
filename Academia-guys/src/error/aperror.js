class AppError extends Error {
    constructor(mensagem, statusCode = 500, detalhes = null) {
      super(mensagem);
      this.name = 'AppError';
      this.statusCode = statusCode;
      this.detalhes = detalhes;
    }
  }
  
  module.exports = AppError;