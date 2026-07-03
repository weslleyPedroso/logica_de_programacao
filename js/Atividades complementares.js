// Crie um programa que lê o sexo do usuário ('M' ou 'F') e exibe a saudação correta: 'Bem-vindo' ou 'Bem-vinda'.

// let sexo = (prompt("Digite F para Feminino e M para Masculino")); // . toUpperCase() também da pra utilizar (ele vai colocar as letras para maiusculas idependentemente do que digitado)
// let status = (sexo === "M"|| sexo === "m")?  "Bem vindo" : (sexo === "F" || sexo === "f")? "Bem vinda":"Invalido";

// console.log(status);

// Domínio do Switch/Case


//Crie um menu de restaurante: exiba as opções (1-Pizza, 2-Hambúrguer, 3-Salada, 4-Suco) e, após o usuário escolher, exiba o nome e o preço do item.

// // let cardápio  = prompt("Digite 1-Pizza, 2-Hambúrguer, 3-Salada, 4-Suco");

// // switch(cardápio) {
// //     case "1":
// //         cardápio = ("Pizza: R$ 50.00");
// //     break
// //     case "2":
// //         cardápio = ("Hambúguer: R$ 25.00");
// //     break
// //     case "3":
// //         cardápio = ("Salada: R$ 15.00");
// //     break
// //     case "4":
// //         cardápio = ("Suco: R$ 10.00");
// //     break

// // }
// // console.log(cardápio);



//Crie um conversor de estações: leia o número do mês e exiba a estação do ano (Verão: 12/1/2 | Outono: 3/4/5 | Inverno: 6/7/8 | Primavera: 9/10/11).

// let mes = (prompt("Digite o mês"));
// let estacao;
// switch (mes) {
//     case "12":
//     case "1":
//     case "2": 
//         estacao =  "Verão";
//     break;
//     case "3":
//     case "4":
//     case "5":
//         estacao =  "Outono";
//     break;
//     case "6":
//     case "7":
//     case "8":
//         estacao = "Inverno";
//     break;
//     case "9":
//     case "10":
//     case "11":
//         estacao = "Primavera";
//     break;
//     default:
//         console.log ("O número não corresponde a um mês do ano")
//         break;
// }  
// console.log ("A estação é:", estacao);



//Crie um tradutor de vogais: leia uma letra e exiba sua tradução para o inglês: A=Apple, E=Elephant, I=Ice cream, O=Orange, U=Umbrella. Para consoantes, exiba 'Não é vogal'.

// let vogal = prompt("Digite uma vogal"). toUpperCase();
// let palavra;

// switch (vogal){
//      case "A":
//     palavra = "Apple";
//     break;
//     case "E":
//     palavra = "Elephant";
//     break;
//     case "I":
//     palavra = "Ice cream";
//     case "O":
//     palavra = "Orange";
//     break
//     case "U":
//     palavra = "Umbrella";
//     default :
//     console.log ("Não é vogal");
//     break
// }
// if (palavra === "A" || palavra === "E" ||palavra === "I" ||palavra === "O" ||palavra === "U" ||palavra === "A"  ){
//     console.log("A palavra é:" ,palavra);
// }

//Domínio de && (E Lógico) e || (OU Lógico)

// 6. **Peça a idade e o tempo de serviço de um trabalhador e informe se ele pode se aposentar. Considere:** 
// - (a) ter pelo menos 65 anos;
// - (b) ou ter trabalhado pelo menos 30 anos;
// - (c) ou ter pelo menos 60 anos e trabalhado pelo menos 25 anos.

// let idade = Number(prompt("Digite a sua idade"));
// let tempo = Number(prompt("Digite seu tempo de serviço"));


// if ( idade >= 65 || tempo >= 30 || idade >= 60 && tempo >=25 ){

// console.log("Você pode se aposentar");
// }else{
//     console.log("Você não pode se aposentar");
// }  


// Seção 3 — Entrada de Dados e Cálculos (prompt / Number / parseFloat)


// 29. Solicite horas trabalhadas e valor da hora. Calcule o salário bruto e o líquido (10% de impostos).
//     - **Fórmula:** `salarioBruto = horas * valorHora` | `salarioLiquido = salarioBruto * 0.90`

// let horas = Number(prompt("Digite quantas horas você trabalha"));
// let valorhora = Number(prompt("Digite o valor da sua hora"));

// let salarioBruto = horas * valorhora;
// let salarioLiquido = salarioBruto * 0.90;

// console.log("Salário bruto: R$ " + salarioBruto.toFixed(2));
// console.log("Salário líquido: R$ " + salarioLiquido.toFixed(2));