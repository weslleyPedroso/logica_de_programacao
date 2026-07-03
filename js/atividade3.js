let número1 = Number(prompt("Escreva o primero número"));
let número2 = Number(prompt("Escreva o segundo número"));

if(número1 > número2){
    console.log("O primeiro número é maior", número1 , '>' , número2);
}
 else if ( número2>número1) {
    console.log("O segundo número é maoir", número2 , '>' , número1);
 } else 
    console.log("São iguais", número1 , '=' , número2);
 