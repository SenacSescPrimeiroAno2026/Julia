let nome = document.querySelector("#nome");
let turma = document.querySelector("#turma");
let tipo = document.querySelector("#tipo");
let notam = document.querySelector("#notam");
let nota = document.querySelector("#nota");

let adicionar = document.querySelector("#adicionar");
let visualizar = document.querySelector("#visualizar");
let erro = document.querySelector("#erro");
let card = document.querySelector(".card");

let visualnome = document.querySelector("#visualnome");
let visualturma = document.querySelector("#visualturma");
let visualtipo = document.querySelector("#visualtipo");
let visualnotam = document.querySelector("#visualnotam");
let visualnota = document.querySelector("#visualnota");

visualizar.addEventListener("click", visualizaritem);
adicionar.addEventListener("click", adicionaritem);

function visualizar(){

if (nome.value == "" || turma.value == "" ||tipo.value == "" || notam.value == "" || nota.value == "") {
    erro.innerText = "Por favor, preencha todos os campos.";
} else {
    erro.innerText = "";
}

erro.innerText = "";


    visualnome.innerText = nome.value;
    visualturma.innerText = turma.value;
    visualtipo.innerText = tipo.value;
    visualnotam.innerText = notam.value;
    visualnota.innerText = nota.value;
}

function adicionaritem() {

    if (nome.value == "" || turma.value == "" ||tipo.value == "" || notam.value == "" || nota.value == "") {
    erro.innerText = "Por favor, preencha todos os campos.";
} else {
    erro.innerText = "";
}

    let novocard = document.createElement("div");
    novocard.className = "card";
    let titulocard = document.createElement("h3");
    titulocard.innerText = nome.value;
    let turmacard = document.createElement("p");
    turmacard.innerText = turma.value;
    let tipocard = document.createElement("p");
    tipocard.innerText = tipo.value;
    let notamcard = document.createElement("p");
    notamcard.innerText = notam.value;
    let notacard = document.createElement("p");
    notacard.innerText = nota.value;
    novocard.appendChild(titulocard);
    novocard.appendChild(turmacard);
    novocard.appendChild(tipocard);
    novocard.appendChild(notamcard);
    novocard.appendChild(notacard);
    
    card.appendChild(novocard);
}