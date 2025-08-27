const livros = [];

function criarLivro(titulo, autor, anoPublicacao, categoria) {
  const livro = {
    id: Date.now(),
    nome: titulo,
    autor: autor,
    ano_publicacao: anoPublicacao,
    categoria: categoria || 'Geral'
  };
  livros.push(livro);
  return livro;
}

function buscarTodosOsLivros() {
  return livros;
}

function buscarLivroPorNome(nome) {
  const buscarNome = livros.find((livro) => livro.nome === nome);

  return buscarNome;
}

function buscarLivroPorCategoria(categoria) {
  const buscarCategoria = livros.find((livro) => livro.categoria === categoria);

  return buscarCategoria;
}

module.exports = {
  criarLivro,
  buscarTodosOsLivros,
  buscarLivroPorNome,
  buscarLivroPorCategoria,}