const { Router } = require("express");
const moviesRoutes = require("./movies.routes");

const routes = Router();

// Aqui dizemos que todas as rotas de filmes começam com /movies
routes.use("/movies", moviesRoutes);

module.exports = routes;