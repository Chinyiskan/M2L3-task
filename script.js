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
let empleado1Horas  = 45;
let empleado1Tarifa = 25000;

let empleado2Nombre = "Luis Torres";
let empleado2Horas  = 32;
let empleado2Tarifa = 30000;

let empleado3Nombre = "Valeria Cruz";
let empleado3Horas  = 18;
let empleado3Tarifa = 28000;

let empleado4Nombre = "Andrés Ríos";
let empleado4Horas  = 40;
let empleado4Tarifa = 22000;

let empleado5Nombre = "Camila Vega";
let empleado5Horas  = 55;
let empleado5Tarifa = 35000;

let totalEmpleados = 5;


// ────────────────────────────────────────────────────────────
//  FUNCIONES DE APOYO (ya implementadas ✅ — no las modifiques)
// ────────────────────────────────────────────────────────────

// Recibe un número y retorna un string con formato "$1.125.000"
function formatearDinero(numero) {
    return "$" + numero.toLocaleString("es-CO");
}

// Recibe los datos de un empleado y retorna su tarjeta HTML lista.
// Tu único trabajo es llamarla con los argumentos correctos dentro del for.
//
//   Uso:     crearTarjeta(nombre, horas, tarifa, pago)
//   Retorna: string con el HTML de la tarjeta
function crearTarjeta(nombre, horas, tarifa, pago) {
    return `
        <div class="col-md-4">
            <div class="sp-card">
                <div class="sp-card-header">
                    <div class="sp-avatar">${nombre.charAt(0)}</div>
                    <div>
                        <p class="sp-card-name">${nombre}</p>
                        <p class="sp-card-role">Freelancer</p>
                    </div>
                </div>
                <div class="sp-card-body">
                    <div class="sp-card-row">
                        <span>Horas trabajadas</span>
                        <strong>${horas} h</strong>
                    </div>
                    <div class="sp-card-row">
                        <span>Tarifa por hora</span>
                        <strong>${formatearDinero(tarifa)}</strong>
                    </div>
                    <div class="sp-card-total">
                        <span>Pago del mes</span>
                        <strong>${formatearDinero(pago)}</strong>
                    </div>
                </div>
            </div>
        </div>
    `;
}


// ────────────────────────────────────────────────────────────
//  FECHA EN NAVBAR (ya funciona — no la toques)
// ────────────────────────────────────────────────────────────

document.getElementById("fechaActual").textContent =
    new Date().toLocaleDateString("es-CO", {
        weekday: "short",
        day:     "2-digit",
        month:   "short",
        year:    "numeric",
    });


// ════════════════════════════════════════════════════════════
//  🎫 TU TICKET: GENERAR NÓMINA
// ════════════════════════════════════════════════════════════
//
//  El botón ya está conectado a esta función.
//  Tu misión: completar los TODO del interior — el resto ya está listo.
//
//  📐 FÓRMULA:    pagoTotal = horas × tarifa
//  📐 ACUMULADOR: una variable en 0 que va sumando cada pagoTotal.
//                 Debe vivir ANTES del for, no dentro.

function generarNomina() {

    // Prepara la pantalla (ya implementado ✅)
    document.getElementById("estadoInicial").style.display = "none";
    document.getElementById("contenedorNomina").innerHTML  = "";

    // TODO 1 — Declara los acumuladores antes del for.
    //   Necesitas uno para el dinero y otro para las horas totales.



    for (let i = 1; i <= totalEmpleados; i++) {

        // TODO 2 — Según el valor de i, asigna nombre, horas y tarifa
        //   del empleado correspondiente usando if / else if.



        // TODO 3 — Calcula pagoTotal y acumula tanto el dinero como las horas.



        // TODO 4 — Llama a crearTarjeta() y agrega el resultado al contenedor.



    } // ← fin del for


    // Resumen al pie (ya implementado ✅)
    document.getElementById("resumenTotal").classList.remove("d-none");
    document.getElementById("totalNomina").textContent      = formatearDinero(acumulador);
    document.getElementById("resumenEmpleados").textContent = totalEmpleados;

    // Stat cards del hero (ya implementado ✅)
    document.getElementById("statHoras").textContent = horasTotales + " h";
    document.getElementById("statTotal").textContent = formatearDinero(acumulador);

} // ← fin de generarNomina()


// ════════════════════════════════════════════════════════════
//  🔥 EXTRA BONUS: SEMÁFORO DE HORAS
// ════════════════════════════════════════════════════════════
//
//  Dentro del for, antes del TODO 4, declara una variable etiqueta
//  y asígnale un valor según las horas del empleado:
//
//    · Más de 40 horas  →  "🟢 Full-time"
//    · Entre 20 y 40    →  "🟡 Part-time"
//    · Menos de 20      →  "🔴 Bajo horas"
//
//  Luego muéstrala en consola junto al nombre del empleado.
//  Resultado esperado: "Sara Méndez → 🟢 Full-time"