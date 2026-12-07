const readline = require('readline');

const entrada = readline.createInterface({

    input: process.stdin,

    output: process.stdout
});

function perguntarNumero() {

    entrada.question('Digite um número: ', function(resposta) {

        const numero = Number(resposta);

        if (resposta.trim() === '' || Number.isNaN(numero)) {
            console.log('Digite apenas números. Tente novamente.');
            perguntarNumero();
            return;
        }

        if (numero % 2 === 0) {

            console.log(`O número ${numero} é par.`);

        } else {

            console.log(`O número ${numero} é ímpar.`);
        }

        entrada.close();
    });
}

perguntarNumero();
