const readline = require('readline');

const entrada = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const hobbies = [];

function perguntarHobby() {
    entrada.question('Digite um hobby ou "fim" para terminar: ', function (resposta) {
        const hobby = resposta.trim();

        if (hobby.toLowerCase() === 'fim') {
            mostrarHobbies();
            entrada.close();
            return;
        }

        if (hobby !== '') {
            hobbies.push(hobby);
        }

        perguntarHobby();
    });
}

function mostrarHobbies() {
    if (hobbies.length === 0) {
        console.log('\nVocê não adicionou nenhum hobby.');
        return;
    }

    console.log('\nSeus hobbies:');
    hobbies.forEach(function (hobby) {
        console.log(`- ${hobby}`);
    });
}

perguntarHobby();
