// Array de objetos com produtos de três categorias.
const produtos = [
  { nome: 'Camiseta Básica', categoria: 'Roupas', preco: 49.90 },
  { nome: 'Calça Jeans', categoria: 'Roupas', preco: 129.90 },
  { nome: 'Fone de Ouvido', categoria: 'Eletrônicos', preco: 89.90 },
  { nome: 'Mouse Sem Fio', categoria: 'Eletrônicos', preco: 59.90 },
  { nome: 'Livro de JavaScript', categoria: 'Livros', preco: 79.90 },
  { nome: 'Livro de HTML e CSS', categoria: 'Livros', preco: 64.50 }
];

const catalogo = document.getElementById('catalogo');
const seletorCategoria = document.getElementById('categoria');
const campoBusca = document.getElementById('busca');
const quantidade = document.getElementById('quantidade');
const formatarPreco = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function mostrarProdutos(lista) {
  catalogo.replaceChildren(); // Limpa os cards anteriores.
  quantidade.textContent = `${lista.length} ${lista.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`;

  if (lista.length === 0) {
    const mensagem = document.createElement('p');
    mensagem.className = 'vazio';
    mensagem.textContent = 'Nenhum produto encontrado.';
    catalogo.appendChild(mensagem);
    return;
  }

  lista.forEach(produto => {
    const card = document.createElement('article');
    card.className = 'card';
    const nome = document.createElement('h2');
    nome.textContent = produto.nome;
    const categoria = document.createElement('p');
    categoria.className = 'categoria';
    categoria.textContent = produto.categoria;
    const preco = document.createElement('p');
    preco.className = 'preco';
    preco.textContent = formatarPreco.format(produto.preco);
    card.appendChild(nome);
    card.appendChild(categoria);
    card.appendChild(preco);
    catalogo.appendChild(card);
  });
}

function filtrarProdutos() {
  const categoriaEscolhida = seletorCategoria.value;
  const textoBusca = campoBusca.value.trim().toLocaleLowerCase('pt-BR');
  const filtrados = produtos.filter(produto => {
    const correspondeCategoria = categoriaEscolhida === 'Todas' || produto.categoria === categoriaEscolhida;
    const correspondeBusca = produto.nome.toLocaleLowerCase('pt-BR').includes(textoBusca);
    return correspondeCategoria && correspondeBusca;
  });
  mostrarProdutos(filtrados);
}

const categorias = [...new Set(produtos.map(produto => produto.categoria))];
categorias.forEach(categoria => {
  const opcao = document.createElement('option');
  opcao.value = categoria;
  opcao.textContent = categoria;
  seletorCategoria.appendChild(opcao);
});

seletorCategoria.addEventListener('change', filtrarProdutos);
campoBusca.addEventListener('input', filtrarProdutos);
mostrarProdutos(produtos);
