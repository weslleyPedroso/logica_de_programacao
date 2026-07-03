// Crie um verificador de ano bissexto: um ano é bissexto se for divisível por 4. Exiba 'Bissexto' ou 'Não bissexto'.

let Ano = Number(prompt("Digite um ano"));

if (Ano % 4 == 0 ) {
    console.log("Ano bixesto")
}else{
    console.log("Ano não bixesto")
}