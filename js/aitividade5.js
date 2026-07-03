// Implemente o algoritmo de pedágio: um veículo paga R$4,50 (moto), R$9,00 (carro), R$13,50 (caminhão leve) ou R$18,00 (caminhão pesado). Leia o tipo de veículo e calcule o pedágio.

let veiculo = Number(prompt("digite 1 para moto, 2 para carro, 3 para chaminhão leve e 4 para caminhão pesado. Qual o seu veiculo?" ));

if (veiculo === 1 ) {
    console.log("page R$4,50 ");
} else if (veiculo === 2){
    console.log("pague R$9,00");
} else if (veiculo  === 3 ){
    console.log("pague R$13,50");
} else if (veiculo === 4 ){
    console.log("page R$18,00");
} else (veiculo > 5)
    console.log("Seu veiculo não é compativel");
