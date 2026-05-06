const database = require("./database"); //Importa conexão
const express = require("express");
const routes = require("./routes"); // Ele busca automaticamente o index.js da pasta routes

const app = express();

//Habilita o servidor a entender JSON
app.use(express.json());

// Usa o centralizador de rotas
app.use(routes);

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});

database.connect();