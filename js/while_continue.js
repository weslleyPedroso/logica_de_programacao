//Processador de lista de compras com canclamento
let produto = 0, total = 0, precoDoProduto = 0;
while (true){
    let entradaCompra = prompt(`Produto${produto+1} - Digite o preço do produto ou fim para finalizar`);
    if (entradaCompra.toLowerCase() === 'fim'){
        break;
    }
    precoDoProduto = parseFloat(entradaCompra);
    if (isNaN(precoDoProduto)|| precoDoProduto < 0){
        console.log("Preço inválido")
        continue;
    }
    total = total + precoDoProduto;
    produto++;
    console.log(`Subtotal ${produto} produtos: R$${total.toFixed(2)}`);

}
console.log(`Total final da compra: R$${total.toFixed(2)}Foram comprados ${produto} produtos`);