CREATE DATABASE escola_db;

CREATE TABLE alunos(
	id INT AUTO_INCREMENT PRIMARY KEY,
	nome VARCHAR(80) NOT NULL,
	cpf CHAR(11) NOT NULL UNIQUE,
	cep CHAR(8),
	uf CHAR(2),
	rua VARCHAR(120),
	numero INT,
	complemento VARCHAR(120),
	data_hora_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	data_hora_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO alunos
	(nome,cpf,cep,uf,rua,numero,complemento)
VALUES
	("Felipe Salvador", "49196453842", "06093060", "SP", "Rua Albino dos Santos", 80, "AP 53"),
	("Luiz Gustavo", "12345678909", "06266414", "SP", "Rua 13 de Julho", 99, "Padaria da Flor"),
	("Rafael Azzi", "40417523187", "74356002", "GO", "Avenida Mar Vermelho", 311, "Supermercado 3 Amores")