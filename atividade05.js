const readline = require('readline');

const entrada = readline.createInterface({

    input: process.stdin,

    output: process.stdout

});

function perguntarIdade() {

    entrada.question('Digite sua idade: ', function(resposta) {

        const idade = Number(resposta);

        if (resposta.trim() === '' || Number.isNaN(idade)) {
            console.log('Digite apenas números. Tente novamente.');
            perguntarIdade();
            return;
        }

        if (idade >= 18) {

            console.log('Você é maior de idade.');

        } else {

            console.log('Você é menor de idade.');
        }

        entrada.close();
    });
}

perguntarIdade();
