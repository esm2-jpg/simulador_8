const { Router } = require("express");
const moviesRoutes = require("./movies.routes");

const routes = Router();

//As rotas de filmes começam com /movies
routes.use("/movies", moviesRoutes);

module.exports = routes;