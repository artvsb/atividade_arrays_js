// Aluno: Arthur Vinicio da Silva Barbosa

vetor = ['Patrícia', 'Júlia', 'Eduardo', 'Maria', 'Expedita'];

console.log(vetor[2]);
vetor.unshift('Oscar');
vetor.push('Rita');
vetor.pop();
console.log(vetor);

num = [2, 4, 6, 8];

let dobro = num.map(x => x*2);

console.log(dobro);

let lista = [1, 3, 5, 7, 9];

maior = lista.filter(x => x>5);
console.log(maior);