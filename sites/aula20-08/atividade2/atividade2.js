let produto = prompt ( 'Qual o produto que ira comprar?' );
let preco = Number ( prompt ( `Qual o preço deste produto?` ) );
let quantidade = Number ( prompt ( `Quantos deste produto quer comprar?` ) );
let promocao = prompt ( `Este produto está em promoção? (sim/não)` );
let total = preco * quantidade;
let desconto = 0;
let final

if (promocao == 'sim'){
    switch (total) {
        case total >= 400:
            desconto = 0.15;
            break;
        case total >= 200:
            desconto = 0.10
            break;
    }
}



alert(`Produto: ${produto} \nQuantidade: ${quantidade} \nTotal: R$ ${total} \nDesconto: R$ ${desconto * total} \nTotal a pagar: R$ ${total - (desconto * total) }`);
