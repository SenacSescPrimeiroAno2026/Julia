//comentario tipos de variaveis
//string, int, float, boolean, caracter
//texto, inteiro, decimal, verdadeiro ou falso, letra

//cadeia nome = "gabriel"  portuguol

//let é usado para declarar variaveis que podem mudar de valor
//const é usado para declarar variaveis que não podem mudar de valor

let nome = "gabriel";
let idade = 17;

console.log("Olá mundo"); 
//console.log() é ultilizado para mostrar algo no console do navegador e é parecido com o escreva do portugol
console.log(nome);
console.log(idade);
console.log("Meu nome é " + nome + " e minha idade é " + idade); //contatenação de strings
console.log(`Meu nome é ${nome} e minha idade é ${idade}`); //template string
console.log(idade+idade); //soma de variaveis
console.log(`a soma da minha idade com ela mesma é ${idade+idade}`); //template string com soma de variaveis
console.log(typeof nome); //typeof é usado para mostrar o tipo da variavel
console.log(typeof idade); 
console.log(typeof ("idade é " + idade));
//alert("Olá mundo"); //alert() é usado para mostrar uma mensagem na tela do navegador
//alert(`Meu nome é ${nome} e minha idade é ${idade}`);