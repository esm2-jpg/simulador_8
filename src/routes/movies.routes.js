const { Router } = require("express");
const MoviesController = require("../controllers/moviescontroller");

const moviesRoutes = Router();
const moviesController = new MoviesController();

// Rota para LISTAR: quando acessar GET /movies, chama o método index
moviesRoutes.get("/", moviesController.index);

// Rota para CRIAR: quando acessar POST /movies, chama o método create
moviesRoutes.post("/", moviesController.create);

// NOVA ROTA ABAIXO:
// O "/:id" significa que vamos passar o número do ID na URL
moviesRoutes.put("/:id", moviesController.update);

// ... as outras rotas continuam aqui ...
moviesRoutes.delete("/:id", moviesController.delete);

module.exports = moviesRoutes;