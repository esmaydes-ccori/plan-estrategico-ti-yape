/* Íconos e ilustraciones propios, dibujados en SVG. */
const ICONOS = {
  persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  moneda: '<circle cx="12" cy="12" r="9"/><path d="M11.500 9c-1-1.700-5-1.500-5 .5s5 1.500 5 3.800-4 2.200-5.200.4M14 16.500l3.500-9"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  enlace: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.700 10.600l6.600-3.200M8.700 13.400l6.600 3.200"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18c-5-5-5-13 0-18"/>',
  billete: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9c-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
  alerta: '<path d="M12 3L22 20H2zM12 10v4M12 17h.01"/>',
  bandera: '<path d="M5 21V4h14l-3 4.500 3 4.500H5"/>',
  balanza: '<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.500 7h5zM20 7l-2.500 7h5z"/>',
  baja: '<path d="M3 6l6 6 4-4 8 9M21 11v6h-6"/>',
  sube: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
  rayo: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  corona: '<path d="M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z"/>',
  nube: '<path d="M7 18a4.500 4.500 0 0 1-.5-9 6 6 0 0 1 11.500 1.500A3.800 3.800 0 0 1 17.500 18z"/>',
  dni: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="10.500" r="2"/><path d="M5 16c.5-2.500 5.500-2.500 6 0M14 10h5M14 14h5"/>',
  banco: '<path d="M3 9l9-6 9 6zM6 9v9M12 9v9M18 9v9M3 21h18"/>',
  tienda: '<path d="M4 4h16l2 6H2zM4 10v10h16V10M9 20v-6h6v6"/>',
  datos: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.700 3.600 3 8 3s8-1.300 8-3V5M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
  equipo: '<circle cx="8" cy="9" r="3"/><circle cx="17" cy="9" r="2.500"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M16 14c3 0 6 2 6 5"/>',
  chat: '<path d="M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5"/>',
  lupa: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  pantalla: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  estrella: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300 7.600 14 3 9.600l6.300-.8z"/>'
};
const icono = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;

const ILUSTRACIONES = (() => {
  const marco = (s, t) => `<svg viewBox="0 0 260 190" role="img" aria-label="${t}">${s}</svg>`;
  const fondo = () => "";
  const cel = (x, y, c, dentro) => `<g transform="translate(${x} ${y})"><rect width="72" height="128" rx="12" fill="#34104f"/><rect x="5" y="9" width="62" height="110" rx="6" fill="${c}"/>${dentro}</g>`;
  const sol = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#00d3c5" stroke="#34104f" stroke-width="3"/><text x="${x}" y="${y + r * .36}" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="${r}" fill="#34104f">S/</text></g>`;
  const si = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#17694a"/><path d="M${x - 6} ${y}l4 5 8-9" fill="none" stroke="#fff" stroke-width="3"/>`;
  let qr = ""; "1110111100001010111011100010101110100011110101101".split("").forEach((b, i) => { if (+b) qr += `<rect x="${13 + i % 7 * 6.600}" y="${28 + (i / 7 | 0) * 6.600}" width="6.200" height="6.200" fill="#34104f"/>`; });
  const app = (x, y, c, n) => `<g transform="translate(${x} ${y})"><rect width="46" height="46" rx="11" fill="${c}"/><g transform="translate(11 11)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONOS[n]}</g></g>`;
  return [
    marco(fondo("#efe4f6") + cel(28, 38, "#fff", `<rect x="5" y="9" width="62" height="30" rx="6" fill="#742284"/><path d="M15 54h42M15 66h28" stroke="#d9c3e8" stroke-width="6" stroke-linecap="round"/><rect x="15" y="88" width="42" height="16" rx="8" fill="#00d3c5"/>`) + cel(160, 38, "#fff", `<rect x="5" y="9" width="62" height="30" rx="6" fill="#742284"/>${si(36, 72)}`) + `<path d="M104 92H154" stroke="#742284" stroke-width="3" stroke-dasharray="5 6"/>` + sol(129, 92, 18), "Dinero que pasa de un celular a otro"),
    marco(fondo("#d8f5f1") + `<g transform="rotate(-6 130 95)"><rect x="46" y="48" width="168" height="104" rx="12" fill="#fff" stroke="#34104f" stroke-width="4"/><rect x="46" y="48" width="168" height="22" rx="10" fill="#742284"/><rect x="60" y="82" width="46" height="56" rx="5" fill="#d9c3e8"/><circle cx="83" cy="102" r="11" fill="#34104f"/><path d="M64 138c2-24 36-24 38 0z" fill="#34104f"/><path d="M120 90h76M120 106h58M120 122h66" stroke="#d9c3e8" stroke-width="7" stroke-linecap="round"/></g>` + si(210, 148), "Documento de identidad aceptado"),
    marco(fondo("#efe4f6") + cel(22, 34, "#742284", `<circle cx="36" cy="60" r="16" fill="#fff"/><path d="M28 60h16M36 52v16" stroke="#742284" stroke-width="4"/>`) + cel(166, 34, "#0b9c93", `<circle cx="36" cy="60" r="16" fill="#fff"/><path d="M28 60h16M36 52v16" stroke="#0b7d76" stroke-width="4"/>`) + `<path d="M100 82h52m-10-9 10 9-10 9M160 112h-52m10-9-10 9 10 9" fill="none" stroke="#34104f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, "Dos billeteras distintas conectadas"),
    marco(fondo("#d8f5f1") + cel(94, 30, "#fff", `${qr}<path d="M14 88h44M14 100h30" stroke="#d9c3e8" stroke-width="6" stroke-linecap="round"/>`) + app(26, 36, "#742284", "billete") + app(26, 106, "#0b7d76", "tienda") + app(188, 36, "#0b7d76", "moneda") + app(188, 106, "#742284", "rayo"), "Celular con QR rodeado de servicios")
  ];
})();
