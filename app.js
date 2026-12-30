// Centro Deportivo Punto Activo - Motor lógico de turnos

// Nombre comercial y valores fijos
const nombreNegocio = "Centro Deportivo Punto Activo";
const precioFutbol5 = 30000;
const precioFuncional = 15000;
const ivaPorcentaje = 0.21;
const descuentoPorcentaje = 0.2;

// Datos de la reserva (cambian con cada cliente)
let nombreCliente = "Lautaro";
let servicioElegido = "Futbol 5"; // "Futbol 5" o "Entrenamiento funcional"
let dineroIngresado = 40000;
let esClienteVip = false;
let codigoCupon = ""; // "PROMO20" da descuento
let cuposDisponibles = 2;
let agendaAbierta = true;
let precioBase = 0;

console.log(`Bienvenido a ${nombreNegocio}`);
console.log(`Cliente: ${nombreCliente}`);

// 1) Se identifica el servicio y se asigna su precio
if (servicioElegido === "Futbol 5") {
  precioBase = precioFutbol5;
} else if (servicioElegido === "Entrenamiento funcional") {
  precioBase = precioFuncional;
} else {
  console.log(`Error: el servicio "${servicioElegido}" no existe.`);
}

// 2) Se procesa la reserva solo si el servicio existe
if (precioBase > 0) {
  if (cuposDisponibles > 0 && agendaAbierta === true) {
    // Descuento para clientes VIP o con cupón
    let descuento = 0;
    if (esClienteVip === true || codigoCupon === "PROMO20") {
      descuento = precioBase * descuentoPorcentaje;
    }

    let precioConDescuento = precioBase - descuento;
    let montoIva = precioConDescuento * ivaPorcentaje;
    let precioFinal = precioConDescuento + montoIva;

    console.log(`Servicio: ${servicioElegido}`);
    console.log(`Precio base: $${precioBase}`);
    console.log(`Descuento: -$${descuento}`);
    console.log(`IVA (21%): +$${montoIva}`);
    console.log(`Total: $${precioFinal}`);

    // 3) Control del pago
    if (dineroIngresado >= precioFinal) {
      let vuelto = dineroIngresado - precioFinal;
      cuposDisponibles--; // el cupo se ocupa solo si pagó
      console.log(`Reserva confirmada. Vuelto: $${vuelto}`);
      console.log(`Cupos restantes: ${cuposDisponibles}`);
    } else {
      let dineroFaltante = precioFinal - dineroIngresado;
      console.log(`Alerta: pago insuficiente. Faltan $${dineroFaltante}`);
    }
  } else {
    console.log("Reserva rechazada: no hay disponibilidad.");
  }
}
