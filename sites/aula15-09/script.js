let Nome = Number(prompt("Digite um texto:"))
let idade = Number(prompt("Digite sua idade:"))
let confirmacao = confirm("voce deseja ver o que digitou?")

/*

//texto_digitao = Number (texto_digitado)
//Number converte o valor escrito para numeros

if (confirmacao){ //se for vdd o codigo dento é executado}
    // if(!confirmacao) { //se for falso o codigo dento é executado
    //if (confirmacao == true) {
    alert(`O texto digitado foi: ${nome} e a idade digitada foi: ${idade}`)
    if ( idade > 18 ){
        alert(`vc é maior de idade`)
    }
} else {
    alert (`Voce n quis ver o texto`)
}

switch (idade) {

    case 18:
        alert(`vc tem 18 anos`)
        break;

    case 19:
        alert(`vc tem 19 anos`)
        break;

    default:
        alert(`vc n tem 18 nem 19 anos`)
}
*/

while (idade < 18) {
    alert(`vc é menor de idade`);
    idade++;
    //idade = idade + 1
}
//let i
alert(`vc é maior de idade`);
for (let i = 0; i < 10; i++) {
    alert (` Contagem: ${i}`)
}

//operadores logicos: && (e) || (ou) ! (não)
/*operadores aritmeticos: + - * / %, ++, --
+ adition
- substraction
* multiplication
/ division
++ increment
-- decrement
% modulo (resto da divisão)
*/
/* compadores: ==, ===, !=, !==, >, <, >=, <=
== igual a (compara só o valor)
=== igual a (compara o valor e o tipo)
!= diferente de (compara só o valor)
!== diferente de (compara o valor e o tipo)
> maior que
<|
*/
//operador ternario: ? (condição) : (se não)

/*
let pode_votar = idade >= 16 ? `vc pode votar` : `vc n pode votar`;
alert(pode_votar);
if (idade >= 16) {
    alert(`vc pode votar`)
}else{
    alert(`vc n pode votar`)
}
    */

alert (mensagem2())
mensagem()
alert (soma (5, 10))
alert (soma (10, 20))

function emensagem() {
    return "ola mundo"
}

function mensagem2() {
    return "olá, mundo2"
}

function soma(a, b) {
    return a + b;
}