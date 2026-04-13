//crie uma funcao saudacao que recebe um nome opcional e retorna,"Olá, visitante ", "Olá, [nome]"

function saudacao(nome: string): string {
    if (nome) {
        return  'Olá, ' + nome +'! Muahahaha.'
    } else {
        return "Olá, Visitante.";
    }
}

console.log(saudacao("Henrique"));
console.log(saudacao(""));