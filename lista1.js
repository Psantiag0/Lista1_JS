//1 - Variáveis e tipos:
// Crie duas variáveis, uma let e uma const, atribuindo valores de tipos diferentes (string e number). Exiba no console o tipo de cada uma usando typeof.

let nome = "Paulo";
const idade = 39;

console.log(typeof nome); //String
console.log(typeof idade); //Number


// 2 - Entrada e decisão simples
// Crie uma função que receba um número e use if para verificar se ele é positivo, negativo ou zero. Retorne uma string com o resultado.

function verificarNumero (numero) {
    if (numero > 0) {
        return "Positivo";
    } else if (numero < 0) {
        return "Negativo";
    } else if (numero === 0){
        return "Zero";
    } else {
        return "Por favor digite um número válido";
    }
};

let resultado = verificarNumero(10);
console.log(resultado); //return "Positivo"

// 3 - Par ou ímpar
// Escreva uma função que receba um número e retorne "Par" se for par ou "Ímpar" se for ímpar, usando o operador % e if/else.

function parOuImpar(numero) {
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar"
    }
};

let modulo = parOuImpar(8);
console.log(modulo); //return Par


// 4 - Laço for básico
// Use um for para imprimir no console todos os números de 1 a 10.

for (let i = 1; i <= 10; i++) {
    console.log(i);
};

// 5 - Soma com for
// Crie uma função que receba um número n e retorne a soma de todos os números de 1 até n usando um laço for.

function somaN(n) {
    let soma = 0

    for (let i = 1; i <= n; i++) {
    soma += i;
};

return soma;
}

let somaComFor = somaN(11)
console.log(somaComFor)

// 6 - Laço while
// Usando while, imprima no console os números de 10 até 1 em ordem decrescente.

let contador = 10

while (contador >= 1) {
    console.log(contador)
    contador--;
}

// 7 - Tabuada
// Crie uma função que receba um número e exiba no console a tabuada desse número de 1 a 10 usando for.

function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} * ${i} = ${numero * i}`);
    };
};

let resultadoTabuada = tabuada(10);


// 8 - Decisão com switch
// Escreva uma função que receba o nome de um dia da semana (em minúsculas) e use switch para retornar se é dia útil ou fim de semana.

function tipoDia(dia) {
    switch (dia) {
        case "segunda":
        case "terca":
        case "quarta":
        case "quinta":
        case "sexta":
            return "Dia útil";
            break
        case "sabado":
        case "domingo":
            return "Fim de semana";
            break
        default:
            return "Dia inválido";
            break
    }
};

let diaDaSemana = tipoDia("domingo");
console.log(diaDaSemana);

// 9 - Função com múltiplos parâmetros
// Crie uma função que receba nome, idade e cidade, e retorne uma frase formatada: "Meu nome é X, tenho Y anos e moro em Z.".

function apresentacao(nome, idade, lugar){
    return `Meu nome é ${nome}, tenho ${idade} anos e moro em ${lugar}`
};

let apresentar = apresentacao("Paulo", 39, "Recife")
console.log(apresentar);

// 10 - Combinação de estruturas
// Crie uma função que receba um array de números e retorne apenas os números pares, usando for e if.

function filtroPares(numeros) {
    let pares = [];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares.push(numeros[i]);
        }
    }
    return pares;
}

let resultadoPares = filtroPares([1, 2, 3, 4, 5, 6, 7]);
console.log(resultadoPares);