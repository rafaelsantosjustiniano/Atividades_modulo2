const readline = require('readline');

const entrada = readline.createInterface({
    input: process.stdin,

    output: process.stdout
});

const livros = [];

function mostrarMenu() {

    console.log('\n1 - Adicionar livro');
    console.log('2 - Buscar livro');
    console.log('3 - Listar livros');
    console.log('4 - Sair');

    entrada.question('Escolha uma opção: ', function(opcao) {

        const escolha = opcao.trim();

        if (escolha === '1') {
            adicionarLivro();
        } else if (escolha === '2') {
            buscarLivro();
        } else if (escolha === '3') {
            listarLivros();
        } else if (escolha === '4') {
            console.log('\nPrograma encerrado.');
            entrada.close();
        } else {
            console.log('\nOpção inválida.');
            mostrarMenu();
        }
    });
}

function adicionarLivro() {

    entrada.question('Digite o título do livro: ', function(titulo) {

        entrada.question('Digite o autor do livro: ', function(autor) {

            const livro = {
                titulo: titulo,
                autor: autor
            };

            livros.push(livro);

            console.log('\nLivro adicionado com sucesso!');

            mostrarMenu();
        });
    });
}

function buscarLivro() {

    entrada.question('\nDigite o título do livro que deseja buscar: ', function(busca) {

        let encontrado = false;

        for (let i = 0; i < livros.length; i++) {

            if (livros[i].titulo.toLowerCase() === busca.toLowerCase()) {

                encontrado = true;

                console.log('\nLivro encontrado!');
                console.log(`Título: ${livros[i].titulo}`);
                console.log(`Autor: ${livros[i].autor}`);
            }
        }

        if (encontrado === false) {
            console.log('\nLivro não encontrado.');
        }

        mostrarMenu();
    });
}

function listarLivros() {

    console.log('\nTodos os livros disponíveis:');

    livros.forEach(function(livro) {

        console.log(`Título: ${livro.titulo}`);

        console.log(`Autor: ${livro.autor}`);

        console.log('--------------------');
    });

    mostrarMenu();
}

mostrarMenu();
