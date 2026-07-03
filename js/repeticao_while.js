// let i = 0;
//     while (i <= 10) {
//      console.log(i);
//      i++;
// }

// Crie um menu, opção: 1-saudação, 2-data, 0-encerra
// let opcao = -1;
// while (opcao !== 0){
//     opcao = Number(prompt(`Digite uma opção: 1 - Saudação\n 2 - Data de Hoje\n 0 - Encerrar`));
//     if (opcao === 1){
//         console.log("Olá Mundo");
//     } else if (opcao === 2){
//         console.log( new Date (). toLocaleDateString('pt-BR'))
//     }else if (opcao === 0){
//         console.log ("Opção Inválida");
// }
// }

//Faça um programa que informe o saldo inicial, realize saques Critério de parada é saldo menor a zero

// let saldo = 1000;
// while (saldo > 0){
//     let saque = Number(prompt(`Saldo: R$ ${saldo.toFixed(2)}\n
//       Digite um valor para saque`));
//     if (saque <= 0){
//         console.log("Saque Inválido");
//     }else if ( saque > saldo){
//         console.log("Saldo Insuficiente") 
//     }else {
//      saldo = saldo - saque; // saldo -=saque
//     console.log(`Saldo autual: R$ ${saldo.toFixed(2)}`);
// }
// }
// console.log("Saldo zerado. Conta encerrada");

//Adivinhar o número sercreto

// const numeroSecreto = Math.floor(Math.random () * 100) + 1;
// let chute = 0;
// let tentativas = 0;
// while (numeroSecreto !== chute){
//     chute = Number(prompt("Adivinhe o número de 1 até 100"));
//     tentativas++;
//     if (chute < numeroSecreto){
//         console.log("Número muito abaixo");
//         alert("Número muito abaixo");
//     }else if (chute > numeroSecreto){
//        console.log("Número muito alto");
//        alert("Número muito alto");
//      }
// }
// console.log("Acertou em", tentativas, "tentativas");
// console.log(`Número secreto é: ${numeroSecreto}`);

//1 Sistema de depósitos: começe com saldo zero, peça depósitos enquanto o saldo for menor que R$5.000. Exiba o saldo final e quantos depósitos foram feitos.
// let saldo = 0;
// let valor;
// let deposito = 0;
// while (saldo < 5000) {
//     valor = Number(prompt("Digite um valor para déposito"));
//     deposito++;
//     saldo += valor;
// }
// console.log ("saldo:",saldo,"Déposito:",deposito)




//2 Implemente o jogo de adivinhação, mas com limite de 7 tentativas.Se errar todas, exiba 'Game over!O número X.'

// const numeroSecreto = Math.floor(Math.random() * 50) + 1;
// let chute = 0;
// let tentativas = 0;

// while (numeroSecreto !== chute && tentativas < 7) {
//     chute = Number(prompt("Adivinhe o número de 1 até 50"));
//     tentativas++;

//     if (chute < numeroSecreto) {
//         console.log("Número muito abaixo");
//         alert("Número muito abaixo");
//     } else if (chute > numeroSecreto) {
//         console.log("Número muito alto");
//         alert("Número muito alto");
//     }
// }

// if (chute === numeroSecreto) {
//     console.log("Acertou em", tentativas, "tentativas");
// } else {
//     console.log(`Game over! O número era ${numeroSecreto}.`);
// }

// console.log(`Número secreto é: ${numeroSecreto}`);



//3 Crie um menu com while: 1-Celsius para Fahrenheit 2-Fahrenheit para Celsius. 0-Sair. Rpeita até o usuário escolher 0.
//Fórmula: Celsius para Fahrenheit(temperatura * 1,8) + 32 || Fahrenheit para Celsius (temperatura - 32) / 1,8

// let opcao;
// let celsius;
// let fahrenheit;
// while ( opcao !== 0) {
//    opcao = Number(prompt("Escolha uma opção 1-Celsius para Fahrenheit 2-Fahrenheit para Celsius. 0-Sair. "))
   
//    if (opcao === 1 ){
//     celsius = Number(prompt("Digite a temperatura em Celsius"));
//     fahrenheit = (celsius * 1.8) + 32;
//         console.log("Fahrenheit:", fahrenheit);
//   }else if (opcao === 2){
//     fahrenheit = Number(prompt("Digite a temperatura em Fahrenheit"))
//     celsius = (fahrenheit - 32) / 1.8;
//         console.log("Celsius:", celsius);
// }
   
// }


