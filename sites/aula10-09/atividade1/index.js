let tentativas = (prompt ( `Quantas tentativas de acesso ja fez` ) );
while ( tentativas <= 3 && permiçao == false ) {

let usuario = (prompt ( `Qual o nome do usuario?` ) );
let tusuario = Number ( prompt ( `Qual o tipo do usuario? (1-Administrador, 2-Professor, 3-Aluno)` ) );
let ativo = prompt ( `O usuario esta ativo? (sim/não)`  );
let acesso = prompt ( `O usuario tem acesso? (sim/não)` );
let permicao

if (acesso == "não") {
    alert (` Usuario bloqueado `);
    permicao = false
} else if (tentativas > 3) {
    alert (` Quantidade maxima de tentativas atendidas `);
    permicao = false
}else if (tusuario >3){
    alert (` Tipo de usuario não encontrado `);
    permicao = false
}else if (ativo == "sim"){
    alert (` Acesso permitido ` );
    permicao = true
}

tentativas ++
}


switch (tusuario) {
    case 1:
        alert (`Tipo do usuario: Administrador `);
        break;
    case 2:
        alert (`Tipo do usuario: Professor `);
        break;
    case 3:
        alert (`Tipo do usuario: Aluno `);
        break;
    default:
        alert (`Usuario Não encontrado `);
}
alert (` Usuario ativo: ${ativo}`);
alert (` Tentativas de acesso: ${tentativas}` );
if (acesso == "não") {
    alert (` Usuario bloqueado `);
} else if (tentativas > 3) {
    alert (` Quantidade maxima de tentativas atendidas `);
}else if (ativo == "sim"){
    alert (` Acesso permitido ` );
}