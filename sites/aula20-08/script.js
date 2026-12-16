let verdadeiro = true; //true = verdadeiro
let falso = false; //false = falso
let decimal = 3.13;
let inteiro = 10;
let texto = 'Olá';

//let opcao = 2
let opcao = Number ( prompt ( 'Selecione uma opcao 1 - 3' ) ); //prompt é usado caixa de aviso html
//let opcao2 = prompt ('opcao2'); o prompt armazena os valores digitados em string, para usarmos estes valores, precisamos converter para o tipo espocifico, no caso, Numero

switch (opcao) {   //escolha
    case "1":
        console.log ( 'Opção 1' );
        break;

    case "2":
        console.log ( 'Opção 2' );
        break;

    case "3":
        console.log ( 'Opção 3' );
        break;

    default:
        console.log ( 'Opção inválida' );
}

alert ('A opção digitada foi: ${ opcao } ')
