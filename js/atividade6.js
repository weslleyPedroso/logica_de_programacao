//Crie um algoritmo que leia o peso e a altura  do usuário e cálcule seu IMC e classifique quanto ao resultado do IMC: 
// Fórmula: imc = peso / altura**2
// - Se IMC é menor que 18,50: 
//     Imprima: "Magresa"
// - Se IMC for entre 18,50 a 24,99:
//     Imprima: "Normal"
// - Se IMC for entre 25 a 29,99:
//     Imprima: "Sobrepeso"
// - Se IMC for entre 30 a 34,99:
//     Imprima: "Obesidade Grau I"
// - Se IMC for entre 35 a 39,99:
//     Imprima: "Obesidade Grau II"
// - Se IMC for maior que 40:
//     Imprima: "Obesidade Grau III"

let peso = Number (prompt("Digite seu peso"));
let altura =  Number (prompt("Digite sua altura"));
let imc = peso/altura **2;

if (imc< 18.50){
    console.log("Magresa");
}else if (imc >= 18.50 && imc <25){
    console.log("Normal");
}else if (imc >= 25 && imc <30){
    console.log("Sobrepeso");
}else if (imc >= 30 && imc <35){
    console.log("Obsidade Grau I");
}else if (imc >= 35 && imc <40){
    console.log("Obsidade Grau II");
}else {
   console.log("Obesidade Grau III");
}