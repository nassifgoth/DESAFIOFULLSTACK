
const API = 'http://localhost:3001';
let token = localStorage.getItem('token');

function mudarTela(nomeDaTela) {
    document.getElementById('telaLogin').classList.add('escondido');
    document.getElementById('telaCadastro').classList.add('escondido');
    document.getElementById('telaTarefas').classList.add('escondido');
    document.getElementById(nomeDaTela).classList.remove('escondido');
}


if (token) {
    mudarTela('telaTarefas');
    carregarTarefas();
}


async function cadastrar() {
    const nome = document.getElementById('cadNome').value;
    const email = document.getElementById('cadEmail').value;
    const senha = document.getElementById('cadSenha').value;

    const resposta = await fetch(API + '/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha })
    });

    if (resposta.ok) {
        alert('Conta criada! Pode fazer o login.');
        mudarTela('telaLogin');
    } else {
        alert('Ops, ocorreu um erro. E-mail já existe?');
    }
}


async function login() {
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    const resposta = await fetch(API + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    if (resposta.ok) {
        const dados = await resposta.json();
        token = dados.token;
        localStorage.setItem('token', token);

        mudarTela('telaTarefas');
        carregarTarefas();
    } else {
        alert('E-mail ou senha errados!');
    }
}

function sair() {
    localStorage.removeItem('token');
    token = null;
    mudarTela('telaLogin');
}


async function carregarTarefas() {
    const resposta = await fetch(API + '/tarefas', {
        headers: { 'Authorization': 'Bearer ' + token }
    });

    if (resposta.status === 401) return sair();

    const tarefas = await resposta.json();
    const lista = document.getElementById('listaDeTarefas');
    lista.innerHTML = '';

    tarefas.forEach(t => {
        const linha = document.createElement('li');
        linha.style.flexDirection = 'column';
        linha.style.alignItems = 'flex-start';

        if (t.status === 'concluída') {
            linha.className = 'concluida';
        }

        const dataFormatada = t.dataLimite ? new Date(t.dataLimite).toLocaleDateString('pt-BR') : 'Sem prazo';

        linha.innerHTML = `
            <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
                <strong>${t.titulo}</strong>
                <div>
                    <button onclick="concluir('${t.id}')" style="width: auto; padding: 5px;">✔️</button>
                    <button onclick="deletar('${t.id}')" style="width: auto; padding: 5px; background: #dc3545;">❌</button>
                </div>
            </div>
            ${t.descricao ? `<small style="color: #666; margin-top: 5px;">${t.descricao}</small>` : ''}
            <small style="color: #007bff; font-weight: bold; margin-top: 2px;">Prazo: ${dataFormatada}</small>
        `;
        lista.appendChild(linha);
    });
}

async function adicionarTarefa() {
    const titulo = document.getElementById('novaTarefa').value;
    const descricao = document.getElementById('legendaTarefa').value;
    const dataLimite = document.getElementById('prazoTarefa').value;

    if (!titulo) return;

    await fetch(API + '/tarefas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
            titulo,
            descricao,
            dataLimite
        })
    });

    // Limpa os campos
    document.getElementById('novaTarefa').value = '';
    document.getElementById('legendaTarefa').value = '';
    document.getElementById('prazoTarefa').value = '';

    carregarTarefas();
}

async function concluir(id) {
    await fetch(API + '/tarefas/' + id, {
        method: 'PUT',
        headers: { 'Authorization': 'Bearer ' + token }
    });
    carregarTarefas();
}

async function deletar(id) {
    await fetch(API + '/tarefas/' + id, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + token }
    });
    carregarTarefas();
}
