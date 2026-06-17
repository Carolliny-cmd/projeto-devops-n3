const express = require('express');
const app = express();

// Função genérica apenas para ter o que testar unitariamente
function calcularDesconto(valor, cupom) {
    if (cupom === 'DEVOPS10') {
        return valor * 0.9;
    }
    return valor;
}

// Rota principal que o Selenium vai acessar no navegador
app.get('/', (req, res) => {
    res.send('<h1>Aplicacao Node.js - N3 DevOps</h1><p id="status">Online</p>');
});

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}

module.exports = { app, calcularDesconto };