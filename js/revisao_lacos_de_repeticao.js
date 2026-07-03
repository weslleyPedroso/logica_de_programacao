//1. **Contagem progressiva**
// - Faça um programa que imprima na tela os números de 1 a 20, um abaixo do outro.
// - Depois modifique o programa para que ele mostre os números um ao lado do outro utilize o `\t`.
// let i = 1;
// let resultado = "";

// while (i <= 20) {
//     resultado += i + "\t";
//     i++;
// }

// console.log(resultado);

// 2. **Contagem regressiva**
//     - Faça programa que imprima na tela a contagem regressiva de 10 até 1, um abaixo do outro.
// let i = 10;
// while (i >= 1) {
//     console.log(i);
//     i--
// }

//3. **Tabuada**
// - Desenvolva um programa que mostre a tabuada do número 5.
// - Considere que a tabuada vai do `0 x 5` ao `10 x 5`.

// let i = 0;
// while ( i <=10){
//     console.log(i * 5);
//     i++
// }

// // 4. **oja de R$ 1,99 do seu Manoel Joaquim**
// //     - O Sr. Manoel Joaquim possui uma grande loja de artigos de R$ 1,99, com cerca de 10 caixas. Para agilizar o cálculo de quanto cada
//  cliente deve pagar ele desenvolveu um tabela que contém o número de itens que o cliente comprou e ao lado o valor da conta. 
//  Desta forma a atendente do caixa precisa apenas contar quantos itens o cliente está levando e olhar na tabela de preços. 
//  Você foi contratado para desenvolver o programa que monta esta tabela de preços, que conterá os preços de 1 até 50 produtos, conforme o exemplo abaixo:
// //         - `Lojas Quase Dois - Tabela de preços
// //         1 - R$ 1.99
// //         2 - R$ 3.98
// //         ...
// //         // 50 - R$ 99.50`


// let preco = 1.99;

// for (let i = 1; i <= 50; i++) {
//     let total = i * preco;
//     console.log(i + " - R$ " + total.toFixed(2));
// }


// 5. **Simulador de Caixa de Supermercado Simples**
//     - Peça ao usuário o preço de vários produtos.
//     - Calcule e exiba o total da compra.
//     - O programa deve fechar apenas quando o usuário digitar `-1`;

// let produto = 0, total = 0, precoDoProduto = 0;
// while (true){
//     let entradaCompra = prompt(`Produto${produto+1} - Digite o preço do produto ou -1 para finalizar`);
//     if (entradaCompra.toLowerCase() === '-1'){
//         break;
//     }
//     precoDoProduto = parseFloat(entradaCompra);
//     if (isNaN(precoDoProduto)|| precoDoProduto < 0){
//         console.log("Preço inválido")
//         continue;
//     }
//     total = total + precoDoProduto;
//     produto++;
//     console.log(`Subtotal ${produto} produtos: R$${total.toFixed(2)}`);

// }
// console.log(`Total final da compra: R$${total.toFixed(2)}Foram comprados ${produto} produtos`);


// let total ;
// let quantidade ;

// while (true) {
//     let preco = prompt("Digite o preço do produto ou -1 para finalizar:");

//     if (preco == -1) {
//      break;
//     }

//     preco = Number(preco);

//   if (isNaN(preco)) {
//        console.log("Preço inválido");
//       continue;
//     }

//     total += preco;
//   quantidade++;
// }

// console.log(`Total da compra: R$ ${total.toFixed(2)}`);
// console.log(`Quantidade de produtos: ${quantidade}`);


// 31. **Contador de Divisores**
//     - Faça um programa que peça um número inteiro positivo.
    // - Conte e exiba a quantidade de divisores desse número.
    // - **Exemplo:** Entrada `12`, saída `Divisores: 1, 2, 3, 4, 6, 12 → Total: 6`

// let numero = Number(prompt("Digite um número inteiro positivo:"))
// let divisor = 1;
// let total = 0;

// while(divisor <= numero) {
//   if (numero % divisor === 0){
//     console.log(divisor);
//     total++
  
//   }
//   divisor++
// }
// console.log("Total:", total);

// 32. **Conversor de Temperatura**
//     - Desenvolva um programa em linguagem C que realize conversões de temperatura de forma flexível. O programa deve permitir que o usuário:
//         - **Digite a temperatura:** O usuário deve inserir um valor numérico representando a temperatura.
//         - **Escolha a escala original:** O usuário deve selecionar a escala de temperatura original (Celsius, Fahrenheit ou Kelvin) através de:
//             - 1 Para Celsius
//             - 2 Para Fahrenheit
//             - 3 para Kelvin
//         - **Escolha a escala de destino:** O usuário deve selecionar a escala de temperatura para a qual deseja converter (Celsius, Fahrenheit ou Kelvin) através de:
//             - 1 Para Celsius
//             - 2 Para Fahrenheit
//             - 3 para Kelvin
//     - Use as fórmulas de Conversão:
//         - Celsius para Fahrenheit: F = C * 9/5 + 32
//         - Celsius para Kelvin: K = C + 273.15
//         - Fahrenheit para Celsius: C = (F - 32) * 5/9
//         - Fahrenheit para Kelvin: K = (F + 459.67) * 5/9
//         - Kelvin para Celsius: C = K - 273.15
//         - Kelvin para Fahrenheit: F = K * 9/5 - 459.67

// let resultado;

// while (true) {
//   let temperatura = Number(prompt("Digite a temperatura:"));
//   let escala1 = Number(prompt("Digite a temperatura original: 0 para cancelar, 1 Celsius, 2 Fahrenheit ou 3 Kelvin"));
//   let escala2 = Number(prompt("Digite a escala para converter: 0 para cancelar, 1 Celsius, 2 Fahrenheit ou 3 Kelvin"));

//   if (escala1 === 0 || escala2 === 0) {
//     break;
//   }

//   if (escala1 === 1 && escala2 === 2){
//     resultado = temperatura * 9/5 + 32;
//     console.log("Resultado:", resultado, "°F");

//   } else if (escala1 === 1 && escala2 === 3) {
//     resultado = temperatura + 273.15;
//     console.log("Resultado:", resultado, "K");

//   } else if (escala1 === 2 && escala2 === 1){
//     resultado = (temperatura - 32) * 5/9;
//     console.log("Resultado:", resultado, "°C");

//   } else if (escala1 === 2 && escala2 === 3 ){
//     resultado = (temperatura + 459.67) * 5/9;
//     console.log("Resultado:", resultado, "K");

//   } else if (escala1 === 3 && escala2 === 1){
//     resultado = temperatura - 273.15;
//     console.log("Resultado:", resultado, "°C");

//   } else if (escala1 === 3 && escala2 === 2){
//     resultado = temperatura * 9/5 - 459.67;
//     console.log("Resultado:", resultado, "°F");

//   } else if (escala1 === escala2){
//     console.log("A temperatura já está na mesma escala");
//   }
// }

