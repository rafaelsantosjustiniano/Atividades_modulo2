const readline = require('readline');

const entrada = readline.createInterface({

    input: process.stdin,

    output: process.stdout
});

function perguntarCafe() {

    entrada.question('Você gosta de café? (sim/não) ', function(resposta) {

        const texto = resposta.trim().toLowerCase();

        if (texto === 'sim') {

            console.log('Você gosta de café!');
            entrada.close();

        } else if (texto === 'não' || texto === 'nao') {

            console.log('Você não gosta de café.');
            entrada.close();

        } else {

            console.log('Responda apenas sim ou não.');
            perguntarCafe();
        }
    });
}

perguntarCafe();
