let nome = (prompt ( 'Qual o nome do aluno?' ) );
alert ( `O nome do aluno é: ${ nome } ` );

let nota = Number ( prompt ( 'Qual a media de nota trimestral do aluno?' ) );
alert ( `A nota do aluno é: ${ nota } ` );

let frequancia = Number ( prompt ( 'Qual a frequencia dele? (numero em porcentagem' ) );
alert ( `A frequência do aluno é: ${ frequancia } % ` );

let trabalho = prompt ( 'O aluno entregou o trabalho? (sim/não)' );
alert ( `O aluno entregou o trabalho: ${ trabalho } ` );

if  (nota >=7 && frequancia >= 75 && trabalho == "sim" ) {
alert (`O aluno foi aprovado!`);
}else {
        alert (`O aluno foi reprovado.`)
}

alert ( `Nome: ${ nome} \n Nota: ${nota} \n frequência: ${ frequencia }% \n Situação do trabalho: ${trabalho}` )