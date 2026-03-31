const btnTheme = document.querySelector('#btn-theme-toggle');
btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

function exemploParentesco() {
    const alvo = document.querySelector('#filhofoco');

    console.log("Elementp alvo: ", alvo.textContent);
    console.log("Pai:", alvo.parentElement);
    console.log("Irmão Anterior:", alvo.previousElementSibling.textContent);
    console.log("Próximo Irmão:", alvo.nextElementSibling.textContent);
}

const btnEstiloMassa = document.querySelector('#btn-estilo-massa');
const btnRestar = document.querySelector('#btn-reset'); // Seleção exata pelo ID
const ItensTest = document.querySelectorAll('.item-test');


// 1. Ação de destacar

btnEstiloMassa.addEventListener('click', () => {
    ItensTest.forEach(item => {
        item.classList.add('highlight');
    });
});

// 2. Ação resetar

btnRestar.addEventListener('click', () => {
    ItensTest.forEach(item => {
        //Remover o CSS
        item.classList.remove('highlight');

        //Remover estilos diretos(inline)
        item.style.backgroundColor = "";
        item.style.color = "";
        item.style.transform = "";
    });

    if (listaLogs) listaLogs.innerHTML = "";

    console.log("Sistema resetado com sucesso!");
});

const btnAddLog = document.querySelector('#btn-add-log');
const listaLogs = document.querySelector('#lista-logs');

btnAddLog.addEventListener('click', () => {
    const texto = inputLog.value;
    if (!texto) return; // Validação simples
    const li = document.createElement('li');
    li.className = 'log-entry'; // Classe definida no CSS
    li.innerHTML = `
<span>${texto}</span>
<button class="btn-delete">❌</button>
`;
    listaLogs.prepend(li); // Adiciona no início da lista
    inputLog.value = ''; // Limpa o campo
});

// O ouvinte fica na LISTA (Pai), não nos botões (Filhos)
listaLogs.addEventListener('click', (event) => {
    // Verificamos se o que foi clicado contém a classe do botão de delete
    if (event.target.classList.contains('btn-delete')) {
        const itemParaRemover = event.target.parentElement; // Pega o <li> pai do botão
        itemParaRemover.remove(); // Remove o log da árvore DOM
        console.log("Log removido via delegação!");
    }
});


//Listas de Exercícios:

//1. Mudar o título ao passar o mouse
const titulo = document.querySelector('#titulo');
titulo.addEventListener('mouseenter', () => {
    titulo.textContent = 'Seu Nome';
});
titulo.addEventListener('mouseleave', () => {
    titulo.textContent = 'Explorador de DOM 5.1';
});

//2. Cor de Alerta 
const inputLog = document.querySelector('#input-log');
inputLog.addEventListener('click', () => {
    if (inputLog.value === '') {
        inputLog.style.border = "2px solid red";
    }
});
inputLog.addEventListener('input', () => {
    inputLog.style.border = "";
});

//3. Contador de Cliques
const btnContador = document.querySelector('#btn-contador');
let contador = 0;
btnContador.addEventListener('click', () => {
    contador++;
    btnContador.textContent = `Contador: ${contador}`;
});


const secaoSistema = document.querySelector('#sistema');

const pContador = document.createElement('p');
pContador.textContent = `Cliques no botão: ${contador}`;
secaoSistema.appendChild(pContador);

btnAddLog.addEventListener('click', () => {
    contador++;
    pContador.textContent = `Cliques no botão: ${contador}`;
});

// Esconder Elementos:

const btnToggleFamilia = document.querySelector('#btn-toggle-familia');
const secaoFamilia = document.querySelector('#familia');
btnToggleFamilia.addEventListener('click', () => {
    secaoFamilia.classList.toggle('hidden'); // Alterna a classe que esconde a seção
    btnToggleFamilia.textContent = secaoFamilia.classList.contains('hidden') ? 'Mostrar Família' : 'Esconder Família';

});


