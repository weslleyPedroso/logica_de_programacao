let frase = "Ola Mundo";
console.log(frase.length); //9
console.log(frase[0]); //0
console.log(frase[2]); //a
console.log(frase[9]); //underfined
console.log(frase.at(-1)); //o
console.log(frase.at(-2)); //d

let texto = 'Logica de programação em javascript';
let includeTexto = texto.includes("javascript");
console.log(includeTexto); //true
let a = texto.startsWith("logica");
console.log(a); //true
let b = texto.endsWith ("script");
console.log(b); //true

let frase2 = "O gato viu o gato";
console.log(frase2.replace("gato","cachorro"));
//O cachorro viu o gato
cobsole.log(frase2.replaceAll("gato","cachorro"))
//Ocachorro viu o cachorro

//SPLIT
let csv = "Ana;bruno;Carla;Diego"
let nome = csv.split( ";");
console.log(nomes);
//[ "Ana" "bruno" "Carla" "Diego" ]
console.log("hello".split(""));
console.log["h" ,"e" ,"l" ,"l" ,"o"]
let apenasNomes2 = csv.split(";",2);
console.log(apenasNomes2); //[ "Ana" "bruno"]

//padStart | padEnd
console.log("hello".padStart(10, "."));
// .....hello
console.log("hello".padEnd(10,"."));
// hello.....

let frase3 = " ola Mundo ";
console.log(frase3.toLowerCase()); //ola mundo
console.log(frase3.toUppeCase());//OLA MUNDO
//trim
//trimStart
//trimENd
//repeat