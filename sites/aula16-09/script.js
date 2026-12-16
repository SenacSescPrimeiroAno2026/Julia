//Arrays - vetores
let carros = ["bmw", "Mercedes", "audi", "ferrari", 1, 2, 3];
//Se nao ultilizassemos o vetor, teriamos que criar uma variavel para cada carro, como:
/*
let carro1 = "bmw";
let carro2 = "Mercedes";
let carro3 = "audi";
let carro4 = "ferrari";
*/

/*
alert(carros[2]); //Audi
//o vetor comessa a acaucular pelo 0, ett bmw = carros[0]
let carro_caro = carros[3];
alert(carro_caro); //ferrari
alert (carros[5]); //3
*/

/*
alert (carros.length); //length quantos elementos ele tem
alert(carros.sort()); //sort coloca  numeros em ordem crescente e dps em ordem alfabetica
alert (carros.length - 1); //length - 1, para saber qual o ultimo elemento do vetor
*/

/*
carros.push ("Porsche"); //push adiciona um elemento no final do vetor
carros.push ("Lamborghini");
carros.pop(); //pop remove o ultimo elemento do vetor

for (let i = 0; i < carros.length; i++) {
    alert(carros[i]); //vai mostrar todos os elementos do vetor
}
 */

//array bidimensional
let jogos = [
    ["FIFA", "PES", "NBA"],
    ["GTA", "Mafia", "Need for Speed"],
    ["Call of Duty", "Battlefield","Far Cry"]
];

alert(jogos[1][2]); //Need for Speed
alert(jogos[2][1]); //Battlefield

for (let i = 0; i < jogos.length; i++) {
    for (let j = 0; j < jogos[i].length; j++) {
        alert(jogos[i][j]);
    }
}