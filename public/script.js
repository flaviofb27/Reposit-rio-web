const urlApi = 'http://localhost:3000/api/livros';

const form = document.getElementById('form-livro');
const tabelaCorpo = document.getElementById('tabela-corpo');
const aviso = document.getElementById('aviso');
const campoBusca = document.getElementById('campo-busca');
const btnCancelar = document.getElementById('btn-cancelar');
const tituloForm = document.getElementById('titulo-form');

function mostrarAviso(texto, tipo) {
    aviso.textContent = texto;
    aviso.className = 'aviso ' + tipo;
    setTimeout(() => {
        aviso.className = 'aviso';
    }, 4000);
}

async function listarLivros(filtro = '') {
    try {
        const url = filtro ? `${urlApi}?busca=${encodeURIComponent(filtro)}` : urlApi;
        const resposta = await fetch(url);
        const livros = await resposta.json();

        tabelaCorpo.innerHTML = '';

        if (livros.length === 0) {
            tabelaCorpo.innerHTML = '<tr><td colspan="7">Nenhum livro encontrado.</td></tr>';
            return;
        }

        livros.forEach(livro => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${livro.id}</td>
                <td>${livro.titulo}</td>
                <td>${livro.autor}</td>
                <td>${livro.ano}</td>
                <td>${livro.categoria}</td>
                <td>${livro.status}</td>
                <td>
                    <button class="btn-editar" onclick="prepararEdicao(${livro.id})">Editar</button>
                    <button class="btn-excluir" onclick="deletarLivro(${livro.id})">Excluir</button>
                </td>
            `;
            tabelaCorpo.appendChild(tr);
        });
    } catch (erro) {
        mostrarAviso('Não foi possível carregar os livros do servidor.', 'erro');
    }
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = document.getElementById('livro-id').value;
    const dados = {
        titulo: document.getElementById('titulo').value,
        autor: document.getElementById('autor').value,
        ano: document.getElementById('ano').value,
        categoria: document.getElementById('categoria').value,
        status: document.getElementById('status').value
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${urlApi}/${id}` : urlApi;

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mostrarAviso(resultado.erro || 'Erro ao salvar.', 'erro');
            return;
        }

        limparFormulario();
        listarLivros(campoBusca.value);
        mostrarAviso(id ? 'Livro atualizado!' : 'Livro cadastrado com sucesso!', 'sucesso');
    } catch (erro) {
        mostrarAviso('Erro de conexão com o servidor.', 'erro');
    }
});

async function prepararEdicao(id) {
    try {
        const resposta = await fetch(`${urlApi}/${id}`);
        const livro = await resposta.json();

        if (!resposta.ok) {
            mostrarAviso(livro.erro, 'erro');
            return;
        }

        document.getElementById('livro-id').value = livro.id;
        document.getElementById('titulo').value = livro.titulo;
        document.getElementById('autor').value = livro.autor;
        document.getElementById('ano').value = livro.ano;
        document.getElementById('categoria').value = livro.categoria;
        document.getElementById('status').value = livro.status;

        tituloForm.textContent = 'Editar Livro #' + livro.id;
        btnCancelar.style.display = 'inline-block';
    } catch (erro) {
        mostrarAviso('Erro ao buscar dados do livro.', 'erro');
    }
}

async function deletarLivro(id) {
    try {
        const resposta = await fetch(`${urlApi}/${id}`, { method: 'DELETE' });
        const resultado = await resposta.json();

        if (!resposta.ok) {
            mostrarAviso(resultado.erro, 'erro');
            return;
        }

        listarLivros(campoBusca.value);
        mostrarAviso('Livro removido.', 'sucesso');
    } catch (erro) {
        mostrarAviso('Erro ao tentar excluir.', 'erro');
    }
}

function limparFormulario() {
    form.reset();
    document.getElementById('livro-id').value = '';
    tituloForm.textContent = 'Adicionar Livro';
    btnCancelar.style.display = 'none';
}

btnCancelar.addEventListener('click', limparFormulario);

campoBusca.addEventListener('input', () => {
    listarLivros(campoBusca.value);
});

listarLivros();