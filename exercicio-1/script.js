const campo = document.getElementById('tarefa');
const botaoAdicionar = document.getElementById('adicionar');
const lista = document.getElementById('lista');
const aviso = document.getElementById('aviso');
const contador = document.getElementById('contador');

function atualizarContador() {
  const quantidade = lista.children.length;
  contador.textContent = `${quantidade} ${quantidade === 1 ? 'tarefa' : 'tarefas'}`;
}

function adicionarTarefa() {
  const texto = campo.value.trim();
  if (texto === '') {
    aviso.textContent = 'Digite uma tarefa antes de adicionar.';
    return;
  }

  aviso.textContent = '';
  const item = document.createElement('li');
  const descricao = document.createElement('span');
  descricao.textContent = texto;
  const remover = document.createElement('button');
  remover.type = 'button';
  remover.textContent = 'Remover';
  remover.setAttribute('aria-label', `Remover tarefa: ${texto}`);
  remover.addEventListener('click', () => {
    item.remove();
    atualizarContador();
  });

  item.appendChild(descricao);
  item.appendChild(remover);
  lista.appendChild(item);
  campo.value = '';
  campo.focus();
  atualizarContador();
}

botaoAdicionar.addEventListener('click', adicionarTarefa);
campo.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') adicionarTarefa();
});
