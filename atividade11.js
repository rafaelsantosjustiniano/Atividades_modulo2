const readline = require('readline');

const entrada = readline.createInterface({
    input: process.stdin,

    output: process.stdout
});

const numeros = [];

entrada.question('Digite o primeiro número: ', function(numero1) {

    numeros.push(Number(numero1));

    entrada.question('Digite o segundo número: ', function(numero2) {

        numeros.push(Number(numero2));

        entrada.question('Digite o terceiro número: ', function(numero3) {

            numeros.push(Number(numero3));

            let soma = 0;

            for (let i = 0; i < numeros.length; i++) {

                soma = soma + numeros[i];
            }

            const media = soma / numeros.length;

            console.log(`A média é: ${media}`);

            entrada.close();
        });
    });
});