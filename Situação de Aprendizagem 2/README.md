# Acessa Next

Protótipo acadêmico de um sistema de gerenciamento de usuários, desenvolvido com HTML, CSS e JavaScript.

## Sobre o projeto

O Acessa Next simula um sistema simples com três telas: login, perfil do usuário e consulta de usuários. Todos os dados exibidos são fictícios e servem apenas para testar a interface e o uso de JavaScript em formulários.

## Telas

| Tela | Arquivo | Descrição |
|------|---------|-----------|
| Login | `index.html` | Formulário de e-mail e senha. Aceita qualquer combinação (acesso demonstrativo). |
| Meu perfil | `perfil.html` | Mostra nome, e-mail, tipo de acesso e status do usuário. |
| Consulta de usuários | `consulta.html` | Tabela de usuários com pesquisa por nome ou e-mail. |

## Wireframe

Antes do desenvolvimento, a ideia foi apresentada em um wireframe interativo de baixa fidelidade.

- Arquivo: `wireframe/wireframe-acessa-next.html`
- Como ver: abra o arquivo no navegador e clique nos botões e links para navegar entre as telas.

## Funcionalidades

- Validação do formulário de login
- Exibição do nome e do e-mail do usuário no perfil
- Pesquisa em tempo real na lista de usuários
- Contador de resultados e aviso quando nenhum usuário é encontrado
- Layout responsivo
- Botão "Sair" para voltar ao login

## Estrutura de pastas

```
acessa-next/
├── index.html
├── perfil.html
├── consulta.html
├── script.js
├── css/
│   └── estilo.css
├── IMAGENS/
│   └── logo.jpg
├── wireframe/
│   └── wireframe-acessa-next.html
└── README.md
```

## Como executar

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/acessa-next.git
   ```
2. Abra o arquivo `index.html` no navegador.

Não é necessário instalar nada nem usar servidor.

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Informações acadêmicas

- **Exercício:** JavaScript aplicado a Formulários
- **Aluno:** Nycollas Raphael dos Santos Silva
- **Turma:** WEBI-ISW028-A

## Aviso

Este é um protótipo acadêmico. Não há autenticação real nem banco de dados, e os dados exibidos são fictícios.
