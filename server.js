const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const app = express();
const porta = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Evita que o servidor quebre se alguém enviar um JSON mal formatado
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError) {
        return res.status(400).json({ erro: 'Formato JSON inválido.' });
    }
    next();
});

const caminhoBanco = path.join(__dirname, 'banco', 'dados.db');
const caminhoSql = path.join(__dirname, 'banco', 'schema.sql');

const db = new sqlite3.Database(caminhoBanco, (erro) => {
    if (erro) {
        console.error('Erro ao abrir o banco:', erro.message);
    } else {
        console.log('Banco SQLite conectado.');
        iniciarBanco();
    }
});

function iniciarBanco() {
    const sql = fs.readFileSync(caminhoSql, 'utf8');
    db.exec(sql, (erro) => {
        if (erro) {
            console.error('Erro ao rodar schema.sql:', erro.message);
            return;
        }
        // Garante que os 10 registros iniciais existam se a tabela estiver vazia
        db.get('SELECT COUNT(*) as qtd FROM livros', (err, row) => {
            if (!err && row.qtd === 0) {
                const partes = sql.split(';');
                const inserts = partes.filter(p => p.trim().toUpperCase().startsWith('INSERT'));
                if (inserts.length > 0) {
                    db.exec(inserts.join(';') + ';');
                }
            }
        });
    });
}

// Listar livros (também aceita filtro ?busca=...)
app.get('/api/livros', (req, res) => {
    const busca = req.query.busca;
    let query = 'SELECT * FROM livros ORDER BY id DESC';
    let params = [];

    if (busca && busca.trim() !== '') {
        query = 'SELECT * FROM livros WHERE titulo LIKE ? OR autor LIKE ? OR categoria LIKE ? ORDER BY id DESC';
        const termo = `%${busca.trim()}%`;
        params = [termo, termo, termo];
    }

    db.all(query, params, (erro, linhas) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao buscar os livros.' });
        }
        res.json(linhas);
    });
});

// Buscar um livro específico pelo ID
app.get('/api/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!id) {
        return res.status(400).json({ erro: 'ID inválido.' });
    }

    db.get('SELECT * FROM livros WHERE id = ?', [id], (erro, livro) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro no servidor.' });
        }
        if (!livro) {
            return res.status(404).json({ erro: 'Livro não encontrado.' });
        }
        res.json(livro);
    });
});

// Cadastrar novo livro
app.post('/api/livros', (req, res) => {
    const { titulo, autor, ano, categoria, status } = req.body;

    if (!titulo || !titulo.trim() || !autor || !autor.trim() || !categoria || !categoria.trim() || !ano) {
        return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios.' });
    }

    const anoNum = Number(ano);
    if (isNaN(anoNum) || anoNum < 1000 || anoNum > 2030) {
        return res.status(400).json({ erro: 'Informe um ano válido.' });
    }

    const situacao = status && status.trim() ? status.trim() : 'Disponível';
    const sql = 'INSERT INTO livros (titulo, autor, ano, categoria, status) VALUES (?, ?, ?, ?, ?)';

    db.run(sql, [titulo.trim(), autor.trim(), anoNum, categoria.trim(), situacao], function (erro) {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao salvar no banco.' });
        }
        res.status(201).json({
            id: this.lastID,
            titulo: titulo.trim(),
            autor: autor.trim(),
            ano: anoNum,
            categoria: categoria.trim(),
            status: situacao
        });
    });
});

// Editar livro
app.put('/api/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const { titulo, autor, ano, categoria, status } = req.body;

    if (!id) {
        return res.status(400).json({ erro: 'ID inválido.' });
    }

    if (!titulo || !titulo.trim() || !autor || !autor.trim() || !categoria || !categoria.trim() || !ano) {
        return res.status(400).json({ erro: 'Todos os campos obrigatórios devem ser preenchidos.' });
    }

    const anoNum = Number(ano);
    if (isNaN(anoNum) || anoNum < 1000 || anoNum > 2030) {
        return res.status(400).json({ erro: 'Informe um ano válido.' });
    }

    const situacao = status && status.trim() ? status.trim() : 'Disponível';
    const sql = 'UPDATE livros SET titulo = ?, autor = ?, ano = ?, categoria = ?, status = ? WHERE id = ?';

    db.run(sql, [titulo.trim(), autor.trim(), anoNum, categoria.trim(), situacao, id], function (erro) {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao atualizar o livro.' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ erro: 'Livro não encontrado.' });
        }
        res.json({ mensagem: 'Livro atualizado com sucesso.' });
    });
});

// Excluir livro
app.delete('/api/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!id) {
        return res.status(400).json({ erro: 'ID inválido.' });
    }

    db.run('DELETE FROM livros WHERE id = ?', [id], function (erro) {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao excluir o livro.' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ erro: 'Livro não encontrado.' });
        }
        res.json({ mensagem: 'Livro excluído com sucesso.' });
    });
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});