// Criamos uma lista (array)
let movies = [];

class MoviesController {
  // Função para LISTAR filmes (GET)
  index(request, response) {
    return response.json(movies);
  }

  // Função para CRIAR filmes (POST)
  create(request, response) {
    // Pegando dados e enviando para o corpo
    const { title, description, director, year, genre, image, video } = request.body;

    // Criando um objeto para o novo filme com um ID aleatório
    const newMovie = {
      id: Math.floor(Math.random() * 1000),
      title,
      description,
      director,
      year,
      genre,
      image,
      video
    };

    // Adicionando em "movies"
    movies.push(newMovie);

    // Retornar o filme criado com o status 201
    return response.status(201).json(newMovie);
  }

  // Função para ATUALIZAR filme (PUT)
  update(request, response) {
    const { id } = request.params; // Pegamos o ID pela URL
    const { title, description, director, year, genre, image, video } = request.body; // Novos dados

    // Procurar o filme na pela ID
    const movieIndex = movies.findIndex(movie => movie.id === Number(id));

    if (movieIndex === -1) {
      return response.status(404).json({ message: "Filme não encontrado" });
    }

    // Atualizar os dados do filme naquela posição da lista
   movies[movieIndex] = {
  id: Number(id),
  title: title || movies[movieIndex].title,
  description: description || movies[movieIndex].description, // Novo
  director: director || movies[movieIndex].director,
  year: year || movies[movieIndex].year,
  genre: genre || movies[movieIndex].genre, // Novo
  image: image || movies[movieIndex].image, // Novo
  video: video || movies[movieIndex].video   // Novo
};

    return response.json(movies[movieIndex]);
  }

  // Função para DELETAR um filme
  delete(request, response) {
    const { id } = request.params;

    // Procuramos a posição do filme na lista
    const movieIndex = movies.findIndex(movie => movie.id === Number(id));

    if (movieIndex === -1) {
      return response.status(404).json({ message: "Filme não encontrado" });
    }

    // Removemos o filme da lista usando o comando splice
    movies.splice(movieIndex, 1);

    // Retornamos status 204 (Sucesso, mas sem conteúdo para exibir)
    return response.status(204).send();
  }
}

// Exportamos o Controller para que as Rotas possam usá-lo
module.exports = MoviesController;