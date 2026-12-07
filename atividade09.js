const readline = require('readline');

const entrada = readline.createInterface({
    input: process.stdin,

    output: process.stdout
});

function perguntarFrase() {

    entrada.question('Digite uma frase: ', function(frase) {

        if (frase.trim() === '') {
            console.log('A frase não pode ficar vazia. Tente novamente.');
            perguntarFrase();
            return;
        }

        const quantidadeCaracteres = frase.length;

        console.log(`Sua frase possui ${quantidadeCaracteres} caracteres.`);

        entrada.close();
    });
}

perguntarFrase();
