//selecionar o botao
let botaoatualizar = document.querySelector ("#atualizar");
//pegamos o botao e amarzenamos na variavel botaoatualizar

//criar um evento quando o batao for pressionado
botaoatualizar.addEventListener ("click", atualizarperfil);
//o botao vai ficar esperando o click, e quando der chama a funçao atualizar perfil

function atualizarperfil (){
    let camponome = document.querySelector ("#nome");
    let campoprofissao = document.querySelector ("#profissao");
    let campocidade = document.querySelector ("#cidade");
    let campodescricao = document.querySelector ("#descricao");

    let nomeperfil = document.querySelector ("#nomeperfil");
    let profissaoperfil = document.querySelector ("#profissaoperfil");
    let cidadeperfil = document.querySelector ("#cidadeperfil");
    let descricaoperfil = document.querySelector ("#descricaoperfil");

    if (camponome == ""){
        nomeperfi.innerText = "informe um nome"
    }else{
        nomeperfil.innerText = camponome.Value;
    }
    profissaoperfil.innerText = campoprofissao.Value;
    cidadeperfil.innerText = campocidade.Value;
    descricaoperfil.innerText = campodescricao.Value;

}