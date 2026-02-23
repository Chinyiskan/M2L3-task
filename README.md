# StartupPay — Payroll Engine 💸

> **M2L3 · Sprint de clase · ~35 min**

---

## El contexto

Son las 9:15 AM. Llegas al daily standup y el Tech Lead dice:

> *"Necesitamos generar la nómina de este mes antes del cierre de cuentas.
> El sistema ya tiene el HTML, el CSS y los datos de los cinco freelancers.
> Alguien tiene que conectar el botón y hacer que esto funcione.
> El ticket es tuyo."*

Silencio. Todos te miran. Abres VS Code.

Ese alguien eres tú.

---

## 🧮 La matemática antes del código

Un buen dev entiende el problema **antes** de abrir el editor.

### Pago individual

```
pagoTotal = horas_trabajadas × tarifa_por_hora
```

Ejemplo con Sara Méndez:

```
pagoTotal = 45 horas × $25.000 = $1.125.000
```

### Total de nómina — el acumulador

El total es la suma de los 5 pagos. En JavaScript esto se hace con un **acumulador**: una variable que empieza en `0` y en cada vuelta del bucle suma el pago calculado.

```
acumulador = 0
vuelta 1 → acumulador = 0 + pago₁
vuelta 2 → acumulador = pago₁ + pago₂
... y así hasta 5
```

⚠️ El acumulador debe declararse **antes** del `for`. Si lo declaras dentro, se reinicia a 0 en cada vuelta y pierdes la suma.

---

## 👥 Datos del equipo

| # | Nombre       | Horas | Tarifa/hora |
|---|--------------|-------|-------------|
| 1 | Sara Méndez  | 45    | $25.000     |
| 2 | Luis Torres  | 32    | $30.000     |
| 3 | Valeria Cruz | 18    | $28.000     |
| 4 | Andrés Ríos  | 40    | $22.000     |
| 5 | Camila Vega  | 55    | $35.000     |

---

## 🎫 Tu ticket — 25/30 min

El botón **Generar Nómina** ya está conectado a la función `generarNomina()` en el `script.js`. La función existe pero está vacía. Tu misión es completarla.

Al presionar el botón debe ocurrir esto:

- El estado inicial desaparece y aparecen las tarjetas de los empleados
- Cada tarjeta muestra nombre, horas trabajadas, tarifa por hora y pago del mes
- Al pie aparece el resumen con el total de nómina que pagó la empresa

Sigue los comentarios `TODO` del `script.js` de arriba a abajo.

> 💡 **Tip del Tech Lead:** Los datos están en variables separadas (`empleado1Nombre`, `empleado2Horas`...), no en un array. Dentro del bucle necesitas un `if / else if` para saber qué variables leer según el valor de `i`. Sí, es incómodo. Eso es intencional — la próxima semana entenderás por qué existen los arrays. 😉

> 💡 **Tip del Tech Lead:** Para agregar tarjetas sin borrar las anteriores usa `innerHTML +=`. Pero antes del bucle sí debes limpiar el contenedor con `innerHTML = ""`.

---

## 🔥 Extra Bonus — 10 min

Vuelve al interior del `for` y agrega un **semáforo de horas** que coloree cada tarjeta según las horas trabajadas:

- 🟢 Más de 40 horas → `"horas-altas"` — Full-time
- 🟡 Entre 20 y 40 → `"horas-medias"` — Part-time
- 🔴 Menos de 20 → `"horas-bajas"` — Bajo horas

Declara una variable `claseColor` con el valor correspondiente y úsala en el `className` del div de la tarjeta. Calcula `claseColor` **antes** de construir el HTML.

---

## 🎓 Consejos del Tech Lead

> *"El bucle `for` no es magia. Es solo una forma de no repetir el mismo bloque de código 5 veces. Cada vuelta es idéntica en estructura, solo cambian los datos."*

> *"Prueba después de cada TODO, no al final de todos. Un error pequeño encontrado a tiempo vale más que cinco errores encontrados juntos."*

> *"Si algo no aparece en pantalla, abre la consola del navegador. El error casi siempre está ahí, esperándote."*

---

**Módulo:** 2 — Lección 3: Bucles
**Dificultad:** ⭐⭐ Intermedio
**Tiempo:** 30 min + 10 min extra bonus
