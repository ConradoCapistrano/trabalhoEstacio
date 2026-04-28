CREATE TABLE agendamentos (
    id SERIAL PRIMARY KEY,
    nome_cliente VARCHAR(100) NOT NULL,
    data DATE NOT NULL,
    horario VARCHAR(10) NOT NULL,
    servico VARCHAR(100) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO agendamentos (nome_cliente, data, horario, servico) VALUES
('João Silva', '2026-04-29', '14:00', 'Corte de cabelo'),
('Carlos Souza', '2026-04-29', '15:30', 'Barba'),
('Pedro Lima', '2026-04-30', '10:00', 'Corte + Barba');