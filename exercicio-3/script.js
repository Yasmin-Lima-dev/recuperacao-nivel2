const formulario = document.getElementById('formulario');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const idade = document.getElementById('idade');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');

function mostrarErro(campo, texto) {
  document.getElementById(`erro-${campo.id}`).textContent = texto;
  campo.setAttribute('aria-invalid', texto ? 'true' : 'false');
}

formulario.addEventListener('submit', function (event) {
  event.preventDefault(); // Impede o recarregamento da página.
  mensagem.textContent = '';
  let valido = true;
  let primeiroInvalido = null;

  function validar(campo, erro) {
    mostrarErro(campo, erro);
    if (erro) {
      valido = false;
      if (!primeiroInvalido) primeiroInvalido = campo;
    }
  }

  const nomeDigitado = nome.value.trim();
  // Conta letras, ignorando espaços, números e pontuação.
  const letras = nomeDigitado.match(/\p{L}/gu) || [];
  validar(nome, letras.length < 3 ? 'Digite um nome com pelo menos 3 letras.' : '');

  const emailDigitado = email.value.trim();
  validar(email, !emailDigitado.includes('@') || !emailDigitado.includes('.')
    ? 'Digite um e-mail contendo @ e ponto (.).' : '');

  const idadeDigitada = idade.value.trim();
  const numeroIdade = Number(idadeDigitada);
  validar(idade, idadeDigitada === '' || !Number.isInteger(numeroIdade) || numeroIdade < 16
    ? 'Informe uma idade válida, igual ou maior que 16 anos.' : '');

  validar(senha, senha.value.length < 6 ? 'A senha deve ter pelo menos 6 caracteres.' : '');

  if (!valido) {
    primeiroInvalido.focus();
    return;
  }

  mensagem.textContent = `Cadastro realizado, ${nomeDigitado}!`;
  formulario.reset();
  [nome, email, idade, senha].forEach(campo => mostrarErro(campo, ''));
});
