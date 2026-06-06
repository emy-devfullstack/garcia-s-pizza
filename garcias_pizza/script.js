const btnPromocao = document.getElementById("btnPromocao");
const formPedido = document.getElementById("formPedido");
const mensagemPedido = document.getElementById("mensagemPedido");

// Interação 1: botão com alerta
btnPromocao.addEventListener("click", function () {
  alert("Promoção do dia: pizza grande de Calabresa por apenas R$ 39,90!");
});

// Interação 2: validação do formulário
formPedido.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const pizza = document.getElementById("pizza").value;
  const endereco = document.getElementById("endereco").value.trim();

  if (nome === "" || pizza === "" || endereco === "") {
    mensagemPedido.style.color = "#b00020";
    mensagemPedido.textContent = "Por favor, preencha todos os campos antes de enviar o pedido.";
    return;
  }

  mensagemPedido.style.color = "#176b2c";
  mensagemPedido.textContent = `Pedido confirmado! Obrigado, ${nome}. Sua pizza ${pizza} será entregue em breve no endereço informado.`;
  formPedido.reset();
});
