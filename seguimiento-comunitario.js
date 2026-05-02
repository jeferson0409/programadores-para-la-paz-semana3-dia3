let semana = 1;
let totalSemanas = 5;
let acumulado = 0;

while (semana <= totalSemanas) {
    console.log("Semana:", semana);

    acumulado += 2;

    semana++;
}

console.log("Total de propuestas atendidas:", acumulado);