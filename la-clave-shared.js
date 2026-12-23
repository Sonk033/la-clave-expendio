export const CONFIG = {
  negocioNombre: "La Clave — Expendio de Pan",
  negocioSubtitulo: "Pan con sabor y buen tumbao",
  negocioEslogan: "Pan con sabor y buen tumbao",
  negocioIcono: "🥖",
  negocioLogo: "./logo-oscuro-1.jpg",
  negocioLogoClaro: "./logo-claro-1.jpg"
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbyqipMaXrWCbqWyhKBm60cfSkly01L98oEqXBKyA6huAjbbL32jbCgoC5Rm1oy_bfkZ/exec",
  whatsappTelefono: "5215577502721",
  monedaCodigo: "MXN"
};

export const CLAVE_SESION = "panaderia_sesion_activa";
export const CLAVE_TEMA = "panaderia_tema";

export function crearEstadoInicial() {
  return {
    usuario: "",
    token: "",
    esAdmin: false,
    adminData: null,
    pedidosCliente: [],
    cliente: null,
    clientePedido: null,
    catalogoBase: [],
    catalogo: [],
    cantidades: {},
    notas: ""
  };
}

export function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = String(s || "");
  return d.innerHTML;
}

export function moneda(n) {
  return "$" + Number(n || 0).toFixed(2) + " " + CONFIG.monedaCodigo;
}

export function fechaHoyISO() {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

export function calcularResumenPedido(catalogo, cantidades) {
  const items = (catalogo || [])
    .filter((x) => (cantidades[x.codigo] || 0) > 0)
    .map((x) => ({
      codigo: x.codigo,
      nombre: x.nombre,
      precio: Number(x.precio),
      qty: cantidades[x.codigo],
      subtotal: cantidades[x.codigo] * Number(x.precio)
    }));

  return {
    items,
    piezas: items.reduce((acc, item) => acc + item.qty, 0),
    total: items.reduce((acc, item) => acc + item.subtotal, 0)
  };
}

export function guardarBorrador(estado) {
  if (estado.cliente) {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(estado));
  }
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  location.reload();
}

export async function llamarBackend(payload) {
  const r = await fetch(CONFIG.appsScriptUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return r.json();
}
