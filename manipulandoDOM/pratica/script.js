
const apresentacao = document.querySelector(".perfil__apresentacao");
const input = document.querySelector(".perfil__input");

const botaoAtualizar = document.querySelector(".botao--atualizar");
const botaoTema = document.querySelector(".botao--tema");
const botaoAumentar = document.querySelector(".botao--aumentar");
const botaoDiminuir = document.querySelector(".botao--diminuir");

const perfil = document.querySelector(".perfil");

let tamanhoFonte = 18;

botaoAtualizar.addEventListener("click", () => {

    if (input.value.trim() !== "") {
        apresentacao.textContent = input.value;
        input.value = "";
    }

});

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("tema-escuro");

});

botaoAumentar.addEventListener("click", () => {

    if (tamanhoFonte < 30) {
        tamanhoFonte += 2;
        apresentacao.style.fontSize = tamanhoFonte + "px";
    }

});

botaoDiminuir.addEventListener("click", () => {

    if (tamanhoFonte > 10) {
        tamanhoFonte -= 2;
        apresentacao.style.fontSize = tamanhoFonte + "px";
    }

});
