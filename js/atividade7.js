// //Crie um programa que solicite ao usuário:
// - A UF (estado) de destino do pacote;
// - O peso do pacote em quilogramas.
// O sistema deve calcular o valor do frete de acordo com as seguintes regras:
// - Para entregas em SC, o frete custa R$ 2,50 por kg;
// - Para entregas em SP, RS ou PR, o frete custa R$ 5,00 por kg;
// - Para entregas em AM, PA ou RR, o frete custa R$ 12,00 por kg;
// - Para os demais estados, o frete custa R$ 7,50 por kg.
// Ao final, o programa deve exibir o estado informado e o valor total do frete formatado com duas casas decimais.

let estado = Number (prompt("Se o destino for SC digite 1, Se for SP,RS ou PR digite 2,se o destino for AM,PA ou RR digite 3 se o seu destino for outro digite 4. Qual seu destino?"));
let peso = Number (prompt("Qual o peso do seu pacote?"))

if (estado === 1){
    console.log("O valor será R$",(2.5*peso).toFixed(2));
}else if (estado === 2 ){
    console.log("O valor será R$",(5*peso).toFixed(2));
}else if (estado === 3){
    console.log("O valor será R$",(12*peso).toFixed(2));
}else  {
    console.log("O valor será R$",(7.5*peso).toFixed(2));
}