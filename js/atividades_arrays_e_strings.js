// // # Arrays e Strings - Exercícios

// // ## Bloco 1 — Fundamentos de Array

// // > **ITEM 01**


// // > **Contexto:** Você foi contratado para desenvolver o módulo inicial de um sistema de e-commerce. A equipe de produto forneceu uma lista com os nomes das quatro categorias mais vendidas
// // do site, que devem ser armazenadas para exibição no menu principal.

// //Comando:** *Implemente em JavaScript um programa que armazene as quatro categorias em um array e exiba, utilizando console.log(), a primeira e a última categoria da lista.*


let categorias = ["categoria 1", "categoria 2", "categoria 3", "categoria 4"]
console.log(categorias[0])
console.log(categorias[3])


// // > **ITEM 02**


// // Contexto:** Uma emissora de boletos precisa gerar, em lote, o valor de cada fatura de um conjunto de 5 clientes cadastrados no sistema. Cada valor foi previamente armazenado em um 
// // array de números.

// // > **Comando:** *Implemente em JavaScript um programa que percorra o array de valores das faturas e exiba, para cada uma, o texto ‘Fatura: R$’ seguido do valor, utilizando console.log().*

// //   console.log(`[${indice}] R$${preco.toFixed(2)}`);


let faturas = ["R$ 260","R$ 100","R$ 300", "R$ 400", "R$ 500"]
for(let i = 0; i < 5;i++){
console.log(`a Fatura é de: ${faturas[i]}`)
}

// // > **ITEM 03**


// // > **Contexto:** O setor de estacionamento de um shopping center organiza suas vagas em uma matriz que representa fileiras e colunas do pátio. Cada posição da matriz indica se a vaga 
// //está ocupada (1) ou livre (0).

// // > **Comando:** *Implemente em JavaScript uma matriz 3x3 representando o pátio de estacionamento e exiba, com console.log(), o status da vaga localizada na segunda fileira, 
// //terceira coluna.*

let vagas =[
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
  ];
if(vagas[1][2] === 0){
    console.log("vaga livre")
}else{
    console.log("vaga nao esta disponivel")
}


// // ## Bloco 2 — Array: Inserção, Remoção e Ordenação

// // > **ITEM 04**
// // > 
// // > 
// // > **Contexto:** Em um sistema de atendimento via chat, cada nova mensagem recebida de um cliente deve ser adicionada ao final do histórico da conversa, que é representado por um array
// // de strings.

// // > **Comando:** *Implemente em JavaScript um programa que utilize o método push() para adicionar duas novas mensagens ao final de um array de histórico já existente, exibindo o array 
// //atualizado com console.log().*

// let elementos = ["terra", "agua"]
// console.log(elementos)
// elementos.push("fogo")
// elementos.push( "ar")
// console.log(elementos)

// // > **ITEM 05**


// // > **Contexto:** Um editor de texto online permite que o usuário desfaça sua última ação. Para isso, cada ação realizada é armazenada no final de um array que funciona como uma pilha 
// //de histórico.

// // > **Comando:** *Implemente em JavaScript um programa que utilize o método pop() para remover e exibir, com console.log(), a última ação registrada em um array de histórico de edições.*


// // > **ITEM 06**
// // > 
// // > 
// // > **Contexto:** Um sistema de help desk organiza os chamados por ordem de prioridade: chamados urgentes devem ser inseridos no início da fila de atendimento, enquanto o atendimento sempre remove o chamado que está na primeira posição.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize unshift() para inserir um chamado urgente no início da fila e, em seguida, shift() para atender e exibir, com console.log(), o chamado que será atendido primeiro.*
// // > 

// // > **ITEM 07**
// // > 
// // > 
// // > **Contexto:** Durante a atualização de um catálogo de produtos de uma loja virtual, o time de estoque identificou que um item foi descontinuado e precisa ser removido da lista, ao mesmo tempo em que dois novos produtos precisam ser inseridos na mesma posição.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método splice() para remover um produto de uma posição específica de um array e inserir dois novos produtos naquela mesma posição, exibindo o array resultante com console.log().*
// // > 

// // > **ITEM 08**
// // > 
// // > 
// // > **Contexto:** O painel administrativo de uma plataforma de vendas precisa exibir um ranking dos vendedores com base no total de vendas do mês, do maior para o menor valor.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que ordene, de forma decrescente, um array com os valores de vendas de 5 vendedores, utilizando o método sort() com uma função comparadora, e exiba o resultado com console.log().*
// // > 

// // ## Bloco 3 — Array: Busca, Acesso e Combinação

// // > **ITEM 09**
// // > 
// // > 
// // > **Contexto:** Um aplicativo de resultados esportivos exibe apenas 3 jogos por página, para não sobrecarregar a tela do usuário no celular. A lista completa de jogos do dia já está armazenada em um único array.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método slice() para extrair e exibir, com console.log(), apenas os 3 primeiros jogos de um array com a lista completa de jogos do dia.*
// // > 

// // > **ITEM 10**
// // > 
// // > 
// // > **Contexto:** O setor de logística de um centro de distribuição precisa verificar, rapidamente, se um determinado código de rastreio já consta na lista de encomendas despachadas no dia, antes de registrar uma nova saída.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método includes() para verificar se um código de rastreio informado está presente em um array de códigos já despachados, exibindo o resultado (true ou false) com console.log().*
// // > 

// // > **ITEM 11**
// // > 
// // > 
// // > **Contexto:** O departamento de Recursos Humanos de uma empresa precisa localizar rapidamente, em uma lista de funcionários cadastrados como objetos, o primeiro colaborador que atua no setor de ‘Tecnologia’, para convocá-lo a uma reunião.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método find() para localizar e exibir, com console.log(), o primeiro funcionário do array cujo setor seja ‘Tecnologia’.*
// // > 

// // > **ITEM 12**
// // > 
// // > 
// // > **Contexto:** Durante uma auditoria de sistema, a equipe de suporte técnico precisa identificar a posição exata de um funcionário específico dentro do array de cadastro, para atualizar seus dados diretamente pelo índice.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método findIndex() para localizar e exibir, com console.log(), o índice do funcionário cujo nome seja igual a um valor informado.*
// // > 

// // > **ITEM 13**
// // > 
// // > 
// // > **Contexto:** Um sistema de monitoramento registra continuamente eventos de erro em um array de logs. Para investigar um incidente recente, a equipe de suporte precisa localizar o último registro de erro do tipo ‘falha de conexão’.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método findLastIndex() para localizar e exibir, com console.log(), o índice do último evento do array cujo tipo seja ‘falha de conexão’.*
// // > 

// // > **ITEM 14**
// // > 
// // > 
// // > **Contexto:** Após a fusão de duas filiais de uma rede de lojas, o sistema precisa unificar as duas listas de clientes cadastrados em uma única lista, e em seguida gerar um texto único com os nomes separados por vírgula para envio por e-mail.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize concat() para unir dois arrays de nomes de clientes e, em seguida, join() para transformar o array unificado em uma única string separada por vírgulas, exibindo o resultado com console.log().*
// // > 

// // ## Bloco 4 — Array: Métodos Funcionais e Encadeamento

// // > **ITEM 15**
// // > 
// // > 
// // > **Contexto:** Em decorrência de um reajuste de fornecedor, a loja virtual precisa aplicar um aumento de 8% em todos os preços de um array de produtos, sem alterar a estrutura original da lista.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método map() para gerar um novo array com os preços reajustados em 8%, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 16**
// // > 
// // > 
// // > **Contexto:** O painel de um sistema de pedidos online precisa exibir, separadamente, apenas os pedidos que ainda estão com status ‘pendente’, a partir de um array de objetos que representam todos os pedidos do dia.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método filter() para gerar um novo array contendo apenas os pedidos com status ‘pendente’, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 17**
// // > 
// // > 
// // > **Contexto:** Antes de liberar o cadastro de um novo usuário, o sistema de uma plataforma precisa confirmar que todos os campos obrigatórios do formulário foram preenchidos corretamente.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método every() para verificar se todos os campos de um array de valores do formulário estão preenchidos (diferentes de string vazia), exibindo o resultado (true ou false) com console.log().*
// // > 

// // > **ITEM 18**
// // > 
// // > 
// // > **Contexto:** O dashboard de vendas de uma rede de lojas precisa exibir, em uma única lista, apenas os nomes dos vendedores da filial ‘Centro’ que bateram a meta do mês, ordenados alfabeticamente.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que, a partir de um array de objetos vendedor {nome, filial, bateuMeta}, utilize encadeamento de filter(), map() e sort() para gerar e exibir, com console.log(), a lista de nomes solicitada.*
// // > 

// // ## Bloco 5 — String: Fundamentos e Formatação de Texto

// // > **ITEM 19**
// // > 
// // > 
// // > **Contexto:** Um sistema de controle de qualidade de uma indústria valida o código de barras de cada produto antes da expedição. O primeiro caractere do código indica o país de origem do lote.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que armazene um código de barras em uma string e exiba, com console.log(), o caractere localizado na primeira posição, acessado por índice.*
// // > 

// // > **ITEM 20**
// // > 
// // > 
// // > **Contexto:** Ao migrar a base de clientes para um novo sistema, a equipe de TI identificou que os e-mails cadastrados estão em formatos inconsistentes (alguns em maiúsculas, outros em minúsculas) e precisam ser padronizados antes da importação.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método toLowerCase() para padronizar um e-mail informado, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 21**
// // > 
// // > 
// // > **Contexto:** O campo de busca de um site de buscas de empregos recebe, com frequência, textos digitados com espaços extras no início e no final, o que prejudica a comparação exata com os termos cadastrados no banco de dados.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método trim() para remover os espaços das bordas de um termo de busca informado, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 22**
// // > 
// // > 
// // > **Contexto:** Um sistema de acompanhamento de pedidos exibe, no terminal administrativo, uma barra de progresso textual simples para indicar visualmente o andamento de cada entrega.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método repeat() para gerar uma barra de progresso formada por 10 caracteres ‘█’, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 23**
// // > 
// // > 
// // > **Contexto:** Um sistema de upload de documentos de um portal de RH só aceita arquivos com extensão ‘.pdf’. Antes de processar o envio, o sistema precisa validar o nome do arquivo selecionado pelo usuário.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método endsWith() para verificar se o nome de um arquivo informado termina com a extensão ‘.pdf’, exibindo o resultado (true ou false) com console.log().*
// // > 

// // > **ITEM 24**
// // > 
// // > 
// // > **Contexto:** O setor comercial de uma operadora de telefonia precisa extrair automaticamente o DDD de cada número de telefone cadastrado no sistema, para gerar um relatório de distribuição de clientes por região.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método substring() para extrair os dois primeiros caracteres (DDD) de uma string de telefone no formato ‘49999998888’, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 25**
// // > 
// // > 
// // > **Contexto:** Ao validar o cadastro de novos usuários, o sistema de uma rede social identificou que caracteres especiais proibidos estão sendo utilizados no campo de nome de usuário e precisam ser removidos antes de salvar o registro.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método replaceAll() para substituir todas as ocorrências do caractere ’_’ por espaço em branco em um nome de usuário informado, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 26**
// // > 
// // > 
// // > **Contexto:** Uma transportadora precisa gerar códigos de rastreio padronizados para cada encomenda, sempre com 8 dígitos de comprimento, completando com zeros à esquerda os números menores.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método padStart() para formatar um número de encomenda com 8 dígitos, preenchendo com zeros à esquerda quando necessário, exibindo o resultado com console.log().*
// // > 

// // > **ITEM 27**
// // > 
// // > 
// // > **Contexto:** Um sistema de importação de contatos recebe um arquivo no formato CSV, no qual os dados de cada contato (nome, telefone e e-mail) estão separados por ponto e vírgula em uma única linha de texto.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método split() para separar uma linha de texto no formato ‘nome;telefone;email’ em um array com os três valores, exibindo o resultado com console.log().*
// // > 

// // ## Bloco 6 — Integração entre Array e String

// // > **ITEM 28**
// // > 
// // > 
// // > **Contexto:** O setor financeiro de uma empresa precisa gerar um relatório textual simples com o nome de todos os produtos vendidos no dia, a partir de um array de nomes armazenado pelo sistema de vendas, para anexar em um e-mail de fechamento de caixa.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize o método join() para transformar um array de nomes de produtos vendidos em uma única string, separada por ’ | ’, exibindo o resultado com console.log().*
// // > 

// //ITEM 29**


// //Contexto:** Um sistema de cadastro de clientes recebe o nome completo do usuário em um único campo de texto, mas o sistema de emissão de crachás da empresa precisa apenas das iniciais 
//de cada nome, para gerar um identificador resumido.
// // > 
// // > **Comando:** *Implemente em JavaScript um programa que utilize split() para separar um nome completo em palavras e, em seguida, utilize map() e join() para gerar e exibir, com 
//console.log(), as iniciais de cada palavra separadas por ponto.*
// // >