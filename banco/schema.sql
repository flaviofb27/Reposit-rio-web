CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    ano INTEGER NOT NULL,
    categoria TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Disponível'
);

INSERT INTO livros (titulo, autor, ano, categoria, status) VALUES
('Clean Code', 'Robert C. Martin', 2008, 'Engenharia de Software', 'Disponível'),
('Entendendo Algoritmos', 'Aditya Bhargava', 2016, 'Algoritmos', 'Disponível'),
('O Programador Pragmático', 'Andrew Hunt', 1999, 'Desenvolvimento', 'Emprestado'),
('Redes de Computadores', 'Andrew Tanenbaum', 2011, 'Redes', 'Disponível'),
('Sistemas Operacionais Modernos', 'Andrew Tanenbaum', 2015, 'Sistemas', 'Disponível'),
('JavaScript: O Guia Definitivo', 'David Flanagan', 2020, 'Programação Web', 'Emprestado'),
('Use a Cabeça! SQL', 'Lynn Beighley', 2007, 'Banco de Dados', 'Disponível'),
('Arquitetura Limpa', 'Robert C. Martin', 2017, 'Arquitetura', 'Disponível'),
('Engenharia de Software Moderna', 'Marco Tulio Valente', 2020, 'Engenharia de Software', 'Disponível'),
('Introdução à Computação', 'Michael Sipser', 2012, 'Teoria', 'Emprestado');