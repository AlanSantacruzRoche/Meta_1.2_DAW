
const lineasCodigo = [
    'console.log("Hola mundo");',
    'let x = 10;',
    'x = x + 5;',
    'console.log("Procesando datos...");',
    'let contador = 0;',
    'contador++;',
    'console.log("Operación terminada");',
    'let resultado = 20 * 2;',
    'console.log("Calculando...");',
    'resultado = resultado / 2;'
];

function elegirLinea() {
    const indice = Math.floor(Math.random() * lineasCodigo.length);
    return lineasCodigo[indice];
}

function inicializarSimulacion(numeroProcesos) {

    const procesos = [];

    for (let i = 1; i <= numeroProcesos; i++) {

        const cantidadLineas = Math.floor(Math.random() * 5) + 3;
        const lineas = [];

        for (let j = 0; j < cantidadLineas; j++) {
            lineas.push(elegirLinea());
        }

        const proceso = {
            numero: i,
            lineas: lineas
        };

        procesos.push(proceso);
    }

    return procesos;
}

function iniciarSimulacion(procesos) {

    console.log("\n===== INICIO DE LA SIMULACIÓN =====\n");

    let procesosTerminados = 0;
    let turno = 0;

    while (procesosTerminados < procesos.length) {

        const proceso = procesos[turno];

        if (proceso.lineas.length > 0) {

            const linea = proceso.lineas.shift();

            console.log(
                `Turno ${turno + 1}: ` +
                `Proceso ${proceso.numero} -> ${linea}`
            );

            if (proceso.lineas.length === 0) {
                console.log(
                    `Proceso ${proceso.numero} ha terminado.\n`
                );

                procesosTerminados++;
            }

        }

        turno++;

        if (turno >= procesos.length) {
            turno = 0;
        }
    }

    console.log("===== FIN DE LA SIMULACIÓN =====");
}

const argumento = process.argv[2];

const numeroProcesos = Number(argumento);

if (!Number.isInteger(numeroProcesos) || numeroProcesos <= 0) {

    console.log("Error: debes indicar un número entero de procesos.");
    console.log("Ejemplo: node roundrobin.js 4");

} else {

    const procesos = inicializarSimulacion(numeroProcesos);

    console.log("Procesos inicializados:\n");

    for (const proceso of procesos) {
        console.log(`Proceso ${proceso.numero}:`);

        for (const linea of proceso.lineas) {
            console.log(`  ${linea}`);
        }

        console.log();
    }
    iniciarSimulacion(procesos);
}