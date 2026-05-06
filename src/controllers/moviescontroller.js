const Movie = require("../models/movie"); // Importamos o modelo criado

class MoviesController {
  
  // Listar todos os filmes
  async index(request, response) {
    try {
      const movies = await Movie.find(); // O find() sem nada traz TUDO do banco
      return response.json(movies);
    } catch (error) {
      return response.status(500).json({ error: "Erro ao listar filmes" });
    }
  }

  // Criar um novo filme
  async create(request, response) {
    try {
      const { title, description, director, year, genre, image, video } = request.body;

      // O Mongoose cria o documento e já gera o ID automático (ObjectId)
      const newMovie = await Movie.create({
        title,
        description,
        director,
        year,
        genre,
        image,
        video
      });

      return response.status(201).json(newMovie);
    } catch (error) {
      return response.status(400).json({ error: "Erro ao cadastrar filme" });
    }
  }

  // Atualizar um filme
  async update(request, response) {
    try {
      const { id } = request.params;
      const { title, description, director, year, genre, image, video } = request.body;

      // O findByIdAndUpdate busca pelo ID e atualiza os campos enviados
      // { new: true } faz com que o Mongoose retorne o filme já atualizado
      const updatedMovie = await Movie.findByIdAndUpdate(
        id, 
        { title, description, director, year, genre, image, video },
        { new: true } 
      );

      if (!updatedMovie) {
        return response.status(404).json({ message: "Filme não encontrado" });
      }

      return response.json(updatedMovie);
    } catch (error) {
      return response.status(400).json({ error: "Erro ao atualizar filme" });
    }
  }

  // Deletar um filme
  async delete(request, response) {
    try {
      const { id } = request.params;

      const deletedMovie = await Movie.findByIdAndDelete(id);

      if (!deletedMovie) {
        return response.status(404).json({ message: "Filme não encontrado" });
      }

      return response.status(204).send(); // 204 significa sucesso sem conteúdo
    } catch (error) {
      return response.status(400).json({ error: "Erro ao deletar filme" });
    }
  }

  // Extra: Mostrar apenas UM filme
  async show(request, response) {
    try {
      const { id } = request.params;
      const movie = await Movie.findById(id);
      
      if (!movie) {
        return response.status(404).json({ message: "Filme não encontrado" });
      }

      return response.json(movie);
    } catch (error) {
      return response.status(400).json({ error: "ID inválido" });
    }
  }
}

module.exports = MoviesController;