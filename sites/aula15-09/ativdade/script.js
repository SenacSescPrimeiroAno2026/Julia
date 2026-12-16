let valor_compra = Number(prompt(`Qual o valor do saque?`));
let confir_saque = confirm(`Deseja sacar R$${valor_compra}?`);
let rep = 1;
let reo_for = 1;
let x = "s";
//corretos = [5, 1, 84, 90]
let numeros = [1, 2, 3, 4];

let cartoes = [
    [5, 62, 76, 81],
    [87, 56, 84, 10],
    [89, 1, 65, 92],
    [34, 65, 28, 90]
]

function somaa(a, b, c, d) {
    return a + b + c + d;
}

if (!confir_saque) {
    x = "n";
}

for (x == "n"; x== "n" && rep_for < 4; ){
    valor_compra = Number(prompt(`Qual o valor do saque?`));
    confir_saque = confirm(`Deseja sacar R$${valor_compra}?`);
    if (!confir_saque) {
        x = "n";
    } else {
        x = "s";
        break;
    }
}

while ( rep <= 4 ) {
    let cod = Number(prompt(`Digite o código cartão: \n 1 - 05 62 76 81 \n 2 - 87 56 84 10 \n 3 - 89 01 65 92 \n 4 - 34 65 28 90`));

    switch (cod) {
        case 1:
            if (rep == 1) {
                numeros[0] = cartoes[cod - 1][rep - 1];
            }
            break;

        case 2:
            if (rep == 3) {
                numeros[2] = cartoes[cod - 1][rep - 1];
            }
            break;

        case 3:
            if (rep == 2) {
                numeros[1] = cartoes[cod - 1][rep - 1];
            }
            break;

        case 4:
            if (rep == 4) {
                numeros[3] = cartoes[cod - 1][rep - 1];
            }
            break;

        default:
            numeros[0] = 0
            numeros[1] = 0
            numeros[2] = 0
            numeros[3] = 0
            break;
    }

    rep = rep + 1

}
let soma = confirm(`A soma dos numeros do cartão é ${somaa(numeros[0], numeros[1], numeros[2], numeros[3])}?`)

if (!soma) {
    alert(`Saque cancelado, tente novamente`)
} else {


    if (numeros[0] == 5 && numeros[1] == 1 && numeros[2] == 84 && numeros[3] == 90) {
        alert(`Saque de R$${valor_compra} realizado com sucesso!`)
    } else {
        alert(`Saque cancelado.`)
    }
}


