// let cores = ["azul","amarelo","rosa","vermelho"];
// //["azul", "amarelo","rosa", "vermelho"]
// //["  0  ", "   1    ","  2  ", "   3   "]
// //push ()-> adicional elementos ao final do vetor
// cores.push();
// //["azul", "amarelo","rosa", "vermelho"]
// //pop()-> remove elementos do final do vetor
// cores.pop();
// //["azul", "amarelo","rosa", "vermelho", "roxo", "ciano"]
// //unshift -> adiciona elementos no inicio do vetor
// cores.unshift("laranja", "bege", "preto");
// //shift() -> remove elementos do inicio do vetor
// cores.shift();
// cores.shift();
// //["preto", "azul", "amarelo", "rosa", "vermelho", "roxo"]
// cores.shift();
// //  0  ", "   1    ","  2  ", "   3   ",  "  4  "
// //["azul", "amarelo", "rosa", "vermelho", "roxo"]
// //splice -> remove ou inserir elementos em posição
// cores.splice(3,1)
// //["azul", "amarelo", "rosa","roxo"]
// cores.splice(2,0, "branco", "cinza");
// //["azul", "amarelo","branco", "cinza","rosa", "roxo"]
// //SORT ->  ordenação crescente
// cores.sort();
// //['amarelo', 'azul', 'branco', 'cinza', 'rosa']
// //REVERSE -> ordenação decresente
// cores.reverse();
// //['rosa', 'cinza', 'branco', 'azul', 'amarelo']

// console.log(cores)

// let numeros = [10,1,21,3,100]
// numeros.sort();
// //[1,10,100,21,3]
// numeros.sort((a,b) => a - b);
// //[100,21,10,3,1]
// numeros.sort((a , b)=> b - a);

// //SLICE
// cores.slice(2);
// console.log(cores.slice(2))
// //['cinza', 'branco', 'azul', 'amarelo']
// console.log(cores.slice(2,5))
// //[ 'branco', 'azul', 'amarelo' ]
// console.log(cores.slice(-2))
// //[ 'azul', 'amarelo' ]
// let arrayFatiado = cores.slice(0,-1)
// console.log(arrayFatiado);
// //[ 'rosa', 'cinza', 'branco', 'azul' ]

// let frutas = ["maca", "banana","laranja","banana","uva"]
// //indexOf
// console.log(frutas.indexOf("banana")); // 1
// console.log(frutas.indexOf("limão")); // -1
// //lastIndexOf
// console.log(frutas.lastInexOf("banana")); //3

// //includes
// console.log(frutas.includes("laranja")); //true
// console.log(frutas.includes("manga")); //false
// if (frutas.includes("laranja")) {
//     console.log("temos laranja")
// }

// let alunos = [
//     { id: 1,nome: "joão",nota: 8.5}, //0
//     { id: 2,nome: "lucas",nota: 5.0}, //1
//     { id: 3,nome: "Nicole",nota: 7.0}, //2
//     { id: 4,nome: "Luiz",nota: 3.2} //3
// ];
// let alunoEncontrado = alunos.find (aluno => aluno.nota >= 7.0);
// console.log(alunoEncontrado)
// let indiceAlunoEncontra = alunos>findIndex(aluno => aluno.nota >= 7.0)
// console.log(indiceAlunoEncontrado); //0

// let vetor1 = [1,2,3];
// let vetor2 = [4,5,6];

// let vetorUnico = vetor1.concat(vetor2);
// console.log(vetorUnido); //[1,2,3,4,5,6]

// let vetorUnico2 = vetor1.concat(vetor1);
// console.log(vetorUnido2); //[4,5,6,1,2,3]

// //JOIN
// console.log(vetor1.join()); //1,2,3
// console.log(vetor1.join(" , "));//1 , 2 , 3
// console.log(vetor1.join(" / "));//1 / 2 / 3
// console.log(vetor.join("| "))//1 | 2 | 3