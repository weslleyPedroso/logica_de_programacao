// // ### Item 1

// // **Contexto:** O painel administrativo de uma loja virtual reúne os relatórios das campanhas de marketing da empresa. 
// Durante uma promoção, a equipe acompanha cada dia do período para registrar metas e comparar os resultados diários. Na campanha atual, que ocorre do dia 1 ao dia 15 do mês, o sistema deve gerar no console a numeração sequencial desses dias, que servirá de base para o relatório de acompanhamento.
// // **Comando:** Implemente em JavaScript um programa que exiba no console os números inteiros de 1 a 15, um por linha, utilizando console.log().

// let i = 1;
// while(i <= 15){
//     console.log (i);
//     i++
// }













// // ### Item 2

// // **Contexto:** A tela de manutenção de um sistema web é exibida sempre que o servidor precisa ser reiniciado para a aplicação de atualizações.
//  Para informar os usuários sobre o tempo restante, a interface apresenta uma contagem regressiva em segundos antes da reinicialização. Durante esse intervalo, 
//  o sistema deve mostrar, em ordem decrescente, os valores do número 10 até o número 1.
// // **Comando:** Implemente em JavaScript um programa que exiba no console os números de 10 até 1, em ordem decrescente, um por linha, utilizando console.log().


// let i = 10
// while(i >= 1) {
//     console.log(i)
//     i--
// }







// // ### Item 3

// // **Contexto:** O sistema financeiro de um e-commerce consolida o faturamento diário a partir das vendas registradas no período.
//  Antes de colocar o cálculo em produção, a equipe de desenvolvimento o valida com um cenário de teste composto por 10 vendas, no qual o valor de cada venda, em reais, 
//  corresponde ao seu número de ordem (a 1ª venda equivale a R$ 1, a 2ª a R$ 2, e assim sucessivamente até a 10ª). A soma desses valores representa o faturamento simulado do dia.

// // **Comando:** Implemente em JavaScript um programa que some os valores das 10 vendas (de 1 a 10) e exiba o faturamento total com console.log().


// let i = 0;
//         for ( let venda = 1; venda <= 10; venda ++ ) {
//     i += venda
//  }
//  console.log(i);

// ## Nível Médio

// ### Item 9

// **Contexto:** O setor financeiro de uma empresa administra um carnê de pagamento com 50 parcelas, numeradas de 1 a 50.
//  De acordo com o programa de fidelidade vigente, somente as parcelas de número par concedem pontos ao cliente. Para calcular a pontuação total acumulada, 
//  o sistema precisa percorrer todas as parcelas e somar os números correspondentes apenas às de posição par.

// **Comando:** Implemente em JavaScript um programa que percorra os números de 1 a 50, some apenas os pares e exiba o total ao final com console.log().
// let soma = 0;
// let numero = 1;
// while ( numero <= 50){
//    if (numero % 2 == 0) {

// soma += numero
// }
// numero++
// }
// console.log (soma)

// Um site de exercícios de matemática voltado a estudantes do ensino fundamental oferece um recurso interativo que apresenta 
// a tabela de multiplicação de um número escolhido. A ferramenta serve de apoio à memorização das operações e deve exibir, de forma organizada,
//  os produtos desse número pelos fatores de 1 a 10. O número a ser estudado é definido previamente e armazenado pelo sistema.

// **Comando:** Implemente em JavaScript um programa que, a partir de um número armazenado em uma variável (por exemplo, 7),
//  exiba sua tabuada de 1 a 10 no formato "7 x 1 = 7", utilizando console.log().


// let i = 1;

// while ( i <= 10 ) {
    
// console.log (i * 7);
//     i++;
// }
// ### tem 7

// **Contexto:** O sistema de uma agência de atendimento distribui senhas numeradas sequencialmente aos clientes que aguardam na fila. 
// As senhas de número par direcionam o atendimento ao caixa preferencial, enquanto as de número ímpar são encaminhadas ao caixa comum. Para a faixa de senhas de 1 a 20,
//  o painel precisa listar cada número indicando a qual tipo de atendimento ele corresponde.

// **Comando:** Implemente em JavaScript um programa que percorra os números de 1 a 20 e exiba, para cada um, se a senha é "par" ou "ímpar", 
// utilizando console.log().

// let i = 1;
// while ( i <=20 ){
//  if  ( i % 2 === 0) {
//         console.log ("Par")
//     }else ( i % 2 !== 0 )
//         console.log("Ímpar")
    
//     i++
// }

// ### tem 16

// **Contexto:** Uma transportadora utiliza um sistema de controle de carga para evitar o excesso de peso em seus veículos e 
// cumprir as normas de tráfego. Um caminhão específico suporta carga máxima de 1000 kg, e os pacotes, padronizados em 75 kg cada,
//  são carregados um a um. Por segurança, o carregamento deve ser interrompido antes que a inclusão de um novo pacote faça o peso total ultrapassar o limite permitido.

// **Comando:** Implemente em JavaScript um programa que some pacotes de 75 kg repetidamente, interrompa o carregamento antes de
//  ultrapassar 1000 kg e exiba a quantidade de pacotes e o peso total com console.log().

let peso = 0;
let pacotes = 0;

while (peso + 75 <= 1000) {
    peso += 75;
    pacotes++;
}

console.log("Pacotes:", pacotes);
console.log("Peso total:", peso);
