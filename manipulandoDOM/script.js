const cartao = document.querySelector("#cartao");
const botaoTema = document.querySelector("#botaoTema");

botaoTema.addEventListener("click", () => {
    cartao.classList.toggle("escuro");
});