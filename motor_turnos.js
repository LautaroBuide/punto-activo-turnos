// ==========================================
// CENTRO DEPORTIVO PUNTO ACTIVO
// PROYECTO INTEGRADOR - MODULO 2
// ==========================================

// 1. VARIABLES

const NOMBRE_NEGOCIO = "Centro Deportivo Punto Activo";

const IVA_PORCENTAJE = 0.21;

let nombreCliente = "Lautaro";
let servicioSeleccionado = "Futbol 5";
let precioBaseServicio = 30000;
let agendaAbierta = true;

// Elegir escenario: "A", "B" o "C"
let escenarioSeleccionado = "A";

let cuposDisponiblesDia = 0;
let esClienteVIP = false;
let codigoCuponIngresado = "";

// 2. CONFIGURACION DE ESCENARIOS

if (escenarioSeleccionado === "A") {
  cuposDisponiblesDia = 2;
  esClienteVIP = false;
  codigoCuponIngresado = "";
} else if (escenarioSeleccionado === "B") {
  cuposDisponiblesDia = 5;
  esClienteVIP = true;
  codigoCuponIngresado = "PROMO20";
} else if (escenarioSeleccionado === "C") {
  cuposDisponiblesDia = 0;
  esClienteVIP = false;
  codigoCuponIngresado = "";
}

// 3. REGLA DE NEGOCIO: DISPONIBILIDAD

let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true) {
  reservaAutorizada = true;
  cuposDisponiblesDia--;

  console.log("¡Reserva autorizada!");
} else {
  console.log("Reserva rechazada. No hay disponibilidad.");
}

// 4. FUNCION PARA CALCULAR EL DESCUENTO

function calcularDescuento(precio) {
  return precio * 0.2;
}

// 5. REGLA DE NEGOCIO: DESCUENTO Y FACTURACION

if (reservaAutorizada === true) {
  let descuentoAplicado = 0;

  if (esClienteVIP === true || codigoCuponIngresado === "PROMO20") {
    descuentoAplicado = calcularDescuento(precioBaseServicio);
    console.log("[BENEFICIO] Se aplicó un descuento del 20%.");
  } else {
    console.log("[TARIFA ESTANDAR] No se aplicaron descuentos.");
  }

  // Calculos de facturacion

  let precioConDescuento = precioBaseServicio - descuentoAplicado;

  let montoIVA = precioConDescuento * IVA_PORCENTAJE;

  let precioFinal = precioConDescuento + montoIVA;

  // 6. RESUMEN DE FACTURACION

  console.log("--------------------------------");
  console.log("RESUMEN DE FACTURACION");
  console.log("--------------------------------");

  console.log(`Cliente: ${nombreCliente}`);
  console.log(`Servicio: ${servicioSeleccionado}`);
  console.log(`Precio base: $${precioBaseServicio}`);
  console.log(`Descuento: -$${descuentoAplicado}`);
  console.log(`Precio con descuento: $${precioConDescuento}`);
  console.log(`IVA (21%): +$${montoIVA}`);
  console.log(`TOTAL FINAL: $${precioFinal}`);

  console.log("--------------------------------");
} else {
  console.log("Proceso finalizado sin emisión de cobro.");
}
