let camponome = document.querySelector("#nome"); // querySelector Armazena o valor do nome (html) no campo nome (js)
let campocategoria = document.querySelector("#categoria"); // querySelector Armazena o valor do categoria (html) no campocategoria (js)
let campopreco = document.querySelector("#preco"); // querySelector Armazena o valor do preco (html) no campopreco (js)
let campodescricao = document.querySelector("#descricao"); // querySelector Armazena o valor do descricao (html) no campodescricao (js)

let botaovisualizar = document.querySelector("#visualizar"); // querySelector Armazena o valor do visualizar (html) no botaovisualizar (js)
let botaoadicionar = document.querySelector("#adicionar"); // querySelector Armazena o valor do adicionar (html) no botaoadicionar (js)

let visualnome = document.querySelector("#visualnome"); // querySelector Armazena o valor do visualnome (html) no vusualnome (js)
let visualcategoria = document.querySelector("#visualcategoria"); // querySelector Armazena o valor do visualcategoria (html) no vusualcategoria (js)
let visualpreco = document.querySelector("#visualpreco");// querySelector Armazena o valor do visualpreco (html) no vusualpreco (js)
let visualdescricao = document.querySelector("#visualdescricao"); // querySelector Armazena o valor do visualdescricao (html) no vusualdescricao (js)

let mensagemerro = document.querySelector("#mensagemerro"); // querySelector Armazena o valor do mensagemerro (html) no mensagemerro (js)
let listaitens = document.querySelector("#listaitens"); // querySelector Armazena o valor do listaitens (html) no listaitens (js)

botaovisualizar.addEventListener("click", visualizaritem); // addEventListener adiciona um evento a uma condiçao de uma açao, nesse caso, quando clicar no botao visualizar, ele vai executar a função visualizaritem
botaoadicionar.addEventListener("click", adicionaritem) // addEventListener adiciona um evento a uma condiçao de uma açao, nesse caso, quando clicar no botao adicionar, ele vai executar a função adicionaritem

function validarcampos() {
    if (camponome.value == "" || 
        campocategoria.value == "" ||
        campopreco.value == "" ||
        campodescricao.value == ""
    ) {
        mensagemerro.innerText = "Preenxa todos os campos." // innerText altera o valor de um elemento de texto do html.
        return false;
    } else {
        mensagemerro.innerText = "" // innerText altera o valor de um elemento de texto do html.
        return true;
    }
}

function visualizaritem() {
    if (validarcampos() == false) {
        return;
    }
    let nome = camponome.value; // .value = valor, neste caso guarda o valor do camponome no let nome
    let categoria = campocategoria.value; // .value = valor, neste caso guarda o valor do campocategoria no let categoria
    let preco = campopreco.value; // .value = valor, neste caso guarda o valor do campopreco no let preco
    let descricao = campodescricao.value; // .value = valor, neste caso guarda o valor do campodescricao no let descricao

    visualnome.innerText = nome; // innerText altera o valor de um elemento de texto no html.
    visualcategoria.innerText = categoria; // innerText altera o valor de um elemento de texto do html.
    visualpreco.innerText = preco; // innerText altera o valor de um elemento de texto do html.
    visualdescricao.innerText = descricao; // innerText altera o valor de um elemento de texto do html.
}

function adicionaritem() {
    if (validarcampos == false) {
        return;
    }
    let nome = camponome.value;
    let categoria = campocategoria.value; 
    let preco = campopreco.value; 
    let descricao = campodescricao.value; 

    let novocard = document.createElement("div"); 
    novocard.className = "card"; 
    let titulocard = document.createElement("h3"); 
    titulocard.innerText = nome; 
    let categoriacard = document.createElement("p");
    categoriacard.innerText = "categoria" + categoria; // innerText altera o valor de um elemento de texto do html, neste caso o valor do categoriacard é a categoria
    let precocard = document.createElement("p"); // createElement cria um elemento html, neste caso uma p, armazenando no let precocard
    precocard.innerText = "R$" + preco; // innerText altera o valor de um elemento de texto do html, neste caso o valor do precocard é o preco
    let descricaocard = document.createElement("p"); // createElement cria um elemento html, neste caso uma p, armazenando no let descricaocard
    descricaocard.innerText = descricao; // innerText altera o valor de um elemento de texto do html, neste caso o valor do descricaocard é o let descricao

    novocard.appendChild(titulocard); // appendChild adiciona um elemento em outro elemento
    novocard.appendChild(categoriacard); // appendChild adiciona um elemento em outro elemento
    novocard.appendChild(precocard); // appendChild adiciona um elemento em outro elemento
    novocard.appendChild(descricaocard); // appendChild adiciona um elemento em outro elemento

    listaitens.appendChild(novocard); // appendChild adiciona um elemento em outro elemento

    camponome.value = ""; // value = valor, neste caso deixa o camponome vazio
    campocategoria.value = ""; // value = valor, neste caso deixa o campocategoria vazio
    campopreco.value = ""; // value = valor, neste caso deixa o campopreco vazio
    campodescricao.value = ""; // value = valor, neste caso deixa o campodescricao vazio

    visualnome.innerText = "Nome do produto"; // innerText altera o valor de um elemento de texto do html.
    visualcategoria.innerText = "Categoria"; // innerText altera o valor de um elemento de texto do html.
    visualpreco.innerText = "R$0,00"; // innerText altera o valor de um elemento de texto do html.
    visualdescricao.innerText = "Descrição do produto"; // innerText altera o valor de um elemento de texto do html.
    mensagemerro.innerText = ""; // innerText altera o valor de um elemento de texto do html.
}
