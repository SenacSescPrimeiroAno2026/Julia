let botao = document.querySelector("#button");

botao.addEventListener("click", atualizarperfil);

let quem = localStorage.getItem("quem");

    document.querySelector("#quemperfil").innerText = quem;

    let carreira = localStorage.getItem("carreira");

    if (carreira === "cef") {

      document.querySelector("#carreiraperfil").innerText =
        "Cursando Ensino Fundamental";

    } else if (carreira === "efc") {

      document.querySelector("#carreiraperfil").innerText =
        "Ensino Fundamental Concluído";

    } else if (carreira === "cem") {

      document.querySelector("#carreiraperfil").innerText =
        "Cursando Ensino Médio";

    } else if (carreira === "emc") {

      document.querySelector("#carreiraperfil").innerText =
        "Ensino Médio Concluído";
    }

function atualizarperfil() {

let quem = document.querySelector("#quem");

let carreira = document.querySelector(
    'input[name="carreira"]:checked'
);

if (quem.value == "") {
    alert("Digite um texto em Quem Sou Eu!");
    return;
}

if (carreira == null) {
    alert("Selecione uma opção de carreira!");
    return;
}

localStorage.setItem("quem", quem.value);
localStorage.setItem("carreira", carreira.value);

window.location.href = "perfil.html";

}