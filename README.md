# Order API

API REST desenvolvida em Node.js para gerenciamento de pedidos.  
O projeto utiliza Express, Sequelize e SQL Server para persistência de dados.

## Tecnologias utilizadas

- Node.js
- Express
- Sequelize
- SQL Server
- Dotenv

## Pré-requisitos

Antes de executar o projeto, você precisa ter instalado:

- Node.js
- SQL Server
- npm ou yarn

## Instalação

Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/order-api.git
```

Entre na pasta do projeto:

```bash
cd order-api
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```
DB_SERVER=localhost
DB_DATABASE=orderdb
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
PORT=3000
```

Caso utilize **autenticação do Windows**, ajuste a configuração do banco conforme necessário.

## Executando o projeto

Para iniciar o servidor:

```bash
node server.js
```

## Estrutura do projeto

```
order-api
│
├── src
│   ├── config
│   │   └── database.js
│   ├── controllers
│   ├── models
│   ├── routes
│
├── .env
├── server.js
└── package.json
```


## Autor

Desenvolvido por **Alexandrino Jr**