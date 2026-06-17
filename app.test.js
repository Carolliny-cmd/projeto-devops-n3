const { calcularDesconto } = require('./app');

describe('Testes Unitarios', () => {
    test('Deve aplicar desconto com o cupom correto', () => {
        const resultado = calcularDesconto(100, 'DEVOPS10');
        expect(resultado).toBe(90);
    });

    test('Nao deve aplicar desconto com cupom incorreto', () => {
        const resultado = calcularDesconto(100, 'ERRADO');
        expect(resultado).toBe(100);
    });
});