const bibliotecaService = require('./biblioteca.service');

test('Verificar erro ao criar livro sem nome', () => {
    const resultado = bibliotecaService.criarLivro('', 'Autor Exemplo', 2020, 'Ficção');
    expect(resultado).toBe('Erro: Nome é obrigatório!');  });

test('Verificar erro ao criar livro sem autor', () => {
    const resultado = bibliotecaService.criarLivro('Livro Exemplo', '', 2020, 'Ficção');
    expect(resultado).toBe('Erro: Autor é obrigatório!');});

test('Verificar erro ao criar livro sem ano de publicação', () => {
    const resultado = bibliotecaService.criarLivro('Livro Exemplo', 'Autor Exemplo', '', 'Ficção');
    expect(resultado).toBe('Erro: Ano de publicação é obrigatório!');});

test('listar livros criados', () => {
    bibliotecaService.criarLivro('Livro 1', 'Autor 1', 2020, 'Ficção');
    bibliotecaService.criarLivro('Livro 2', 'Autor 2', 2021, 'Não Ficção');
    const resultado = bibliotecaService.listarLivros();
    expect(resultado.length).toBe(2);});  

test('buscar livro por nome', () => {
    bibliotecaService.criarLivro('Livro Único', 'Autor Único', 2022, 'Ficção');
    const resultado = bibliotecaService.buscarLivroPorNome('Livro Único');
    expect(resultado.nome).toBe('Livro Único');});

test('buscar livro por categoria', () => {
    bibliotecaService.criarLivro('Livro Categoria', 'Autor Categoria', 2023, 'Aventura');
    const resultado = bibliotecaService.buscarLivroPorCategoria('Aventura');
    expect(resultado.categoria).toBe('Aventura');});

test('Livro foi criado com sucesso', () => {
    const resultado = bibliotecaService.criarLivro('Novo Livro', 'Novo Autor', 2024, 'Drama');
    expect(resultado).toHaveProperty('id');
    expect(resultado.nome).toBe('Novo Livro');
    expect(resultado.autor).toBe('Novo Autor');
    expect(resultado.ano_publicacao).toBe(2024);
    expect(resultado.categoria).toBe('Drama');});

test('Verificar erro ao buscar livro sem título', () => {
    const resultado = bibliotecaService.buscarLivroPorNome('');
    expect(resultado).toBe('Erro: Título é obrigatório para busca');});

test('Verificar erro ao buscar livro sem categoria', () => {
    const resultado = bibliotecaService.buscarLivroPorCategoria('');
    expect(resultado).toBe('Erro: Categoria é obrigatória para busca');});

