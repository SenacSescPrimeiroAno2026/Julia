/*
let numero = -1;

if(numero > 0){
    console.log(`O número ${numero} é positivo`);
}   else if(numero < 0){
    console.log(`O número ${numero} é negativo`);
}   else {
    console.log(`O número ${numero} é zero`);
}
console.log(`O número é ${numero}`)

*/

let ano = "primeiro";
let nota1 = 4
let nota2 = 5
let nota3 = 6
let nota4 = 7
let nota5 = 8
let notam = (nota1 + nota2 + nota3 + nota4 + nota5) / 5

if(notam >=7){
    console.log(`O aluno foi aprovado com nota ${notam}`);
} else if(notam >= 5){
    console.log(`O aluno está de recuperação com nota ${notam}`);
} else {
    console.log(`O aluno foi reprovado com nota ${notam}`);
}

if (ano == "primeiro" && notam >= 7){
    console.log(`O aluno foi aprovado para o segundo ano!`);
} else if (ano == "segundo" && notam >= 7){
    console.log(`O aluno foi aprovado para o terceiro ano!`);
} else if (ano == "terceiro" && notam >= 7){
    console.log(`Você se formou!!!`);
} else if (( ano == "primeiro" || ano == "segundo" || ano == "terceiro") && notam > 5){
    console.log(`Nos vemos no fim do ano para as recuperações!`);
} else if (ano == "primeiro" && notam < 5){
    console.log(`infelizmente o aluno foi reprovado no primeiro ano, nos vemos ano que vem!`);
} else if (ano == "segundo" && notam < 5){
    console.log(`infelizmente o aluno foi reprovado no segundo ano, nos vemos ano que vem!`);
} else if (ano == "terceiro" && notam    < 5){
    console.log(`infelizmente o aluno foi reprovado no terceiro ano, nos vemos ano que vem!`);
}else{
    console.log(`Dados inválidos!`);
}