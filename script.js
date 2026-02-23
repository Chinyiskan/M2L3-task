// ══════════════════════════════════════════════════════════════
//  STARTUPPAY — Payroll Engine
//  M2L3 · JavaScript Bootcamp 2026
//
//  INSTRUCCIONES:
//  → Este es el único archivo que debes editar.
//  → El HTML y CSS ya están listos. Tu trabajo es JavaScript.
//  → No borres nada de lo que ya existe.
// ══════════════════════════════════════════════════════════════


// ────────────────────────────────────────────────────────────
//  DATOS DE EMPLEADOS (ya definidos — no los modifiques)
// ────────────────────────────────────────────────────────────

let empleado1Nombre = "Sara Méndez";
let empleado1Horas = 45;
let empleado1Tarifa = 25000;

let empleado2Nombre = "Luis Torres";
let empleado2Horas = 32;
let empleado2Tarifa = 30000;

let empleado3Nombre = "Valeria Cruz";
let empleado3Horas = 18;
let empleado3Tarifa = 28000;

let empleado4Nombre = "Andrés Ríos";
let empleado4Horas = 40;
let empleado4Tarifa = 22000;

let empleado5Nombre = "Camila Vega";
let empleado5Horas = 55;
let empleado5Tarifa = 35000;

let totalEmpleados = 5;


// ────────────────────────────────────────────────────────────
//  FUNCIONES BASE (ya implementadas ✅)
// ────────────────────────────────────────────────────────────

// Recibe un número y retorna un string con formato "$1.125.000"
function formatearDinero(numero) {
    return "$" + numero.toLocaleString("es-CO");
}


// ────────────────────────────────────────────────────────────
//  FECHA EN NAVBAR (ya funciona — no la toques)
// ────────────────────────────────────────────────────────────

document.getElementById("fechaActual").textContent =
    new Date().toLocaleDateString("es-CO", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
    });


// ────────────────────────────────────────────────────────────
//  EVENTO DEL BOTÓN (ya conectado — no lo toques)
// ────────────────────────────────────────────────────────────

document
    .getElementById("btnGenerarNomina")
    .addEventListener("click", generarNomina);


// ════════════════════════════════════════════════════════════
//  🎫 TU TICKET: GENERAR NÓMINA
// ════════════════════════════════════════════════════════════
//
//  El botón ya está conectado a esta función.
//  Tu misión: completarla para que el bucle recorra los 5
//  empleados, calcule el pago de cada uno y muestre su tarjeta.
//
//  📐 FÓRMULA:
//    pagoTotal = horas × tarifa
//    Ejemplo: 45 horas × $25.000 = $1.125.000
//
//  📐 ACUMULADOR:
//    Declara una variable en 0 antes del for.
//    En cada vuelta súmale el pagoTotal del empleado.
//    Al final tienes el costo total de la nómina del mes.
//
//  ⚠️ DATO CLAVE:
//    Los datos están en variables separadas (empleado1Nombre,
//    empleado2Horas, etc.), no en un array.
//    Dentro del bucle necesitas un if/else if para saber
//    qué variables leer según el valor de i.
//    Sí, es incómodo. Eso es intencional. 😉

function generarNomina() {

    // TODO: Oculta el estado inicial y prepara el contenedor de tarjetas.
    //   ids: "estadoInicial" y "contenedorNomina"



    // TODO: Declara el acumulador de nómina ANTES del for, iniciado en 0.



    for (let i = 1; i <= totalEmpleados; i++) {

        // TODO: Declara nombre, horas y tarifa.
        //   Usa if / else if para asignarles los datos del empleado correcto
        //   según el valor de i.



        // TODO: Calcula pagoTotal = horas × tarifa.



        // TODO: Suma pagoTotal al acumulador.



        // TODO: Construye la tarjeta HTML del empleado y agrégala al contenedor.
        //   Debe mostrar: nombre, horas trabajadas, tarifa por hora y pago total.
        //   Usa formatearDinero() para los valores de dinero.
        //   Para agregar sin borrar las tarjetas anteriores: innerHTML +=



    } // ← fin del for


    // TODO: Muestra el resumen de nómina total al pie de la página.
    //   id del bloque: "resumenTotal" (tiene la clase "d-none", quítasela)
    //   id del monto:  "totalNomina"
    //   id del conteo: "resumenEmpleados"



} // ← fin de generarNomina()


// ════════════════════════════════════════════════════════════
//  🔥 EXTRA BONUS: SEMÁFORO DE HORAS
// ════════════════════════════════════════════════════════════
//
//  Si terminaste el ticket principal, vuelve al interior del for
//  y agrega lógica para colorear cada tarjeta según las horas:
//
//    · Más de 40 horas  → clase CSS "horas-altas"   🟢 Full-time
//    · Entre 20 y 40    → clase CSS "horas-medias"  🟡 Part-time
//    · Menos de 20      → clase CSS "horas-bajas"   🔴 Bajo horas
//
//  Declara una variable claseColor antes de construir la tarjeta
//  y úsala en el className del div principal de la tarjeta.
//  El orden importa: calcula claseColor ANTES de armar el HTML.