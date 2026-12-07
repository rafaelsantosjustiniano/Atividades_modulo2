
const readline = require('readline');

const entrada = readline.createInterface({
    
    input: process.stdin,

    
    output: process.stdout
});

entrada.question('Digite seu nome: ', function(nome) {

    entrada.question('Digite sua idade:', function(idade) {

        entrada.question('Você possui CNH?', function(resposta){
        
            const possuiCNH = resposta.toLowerCase() === 'sim';

                const usuario = {
                    nome : nome,
                    idade : idade,
                    possuiCNH : possuiCNH
                };

        
        console.log(`Olá, ${nome}! Você tem ${idade} anos.`);

        if (possuiCNH){
            console.log('Você possui CNH.');
        } else {
            console.log('Você não possui CNH.');
        }

        console.log(usuario);

        entrada.close();

         });
   
    });

});