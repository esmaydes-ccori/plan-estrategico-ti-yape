/* Tablas, pestañas, filtros y MPEC interactiva. */
{
const $ = s => document.querySelector(s);
const f2 = n => (Math.round((n + 1e-9) * 100) / 100).toFixed(2);
const corto = c => DATOS.cortos[c][0], dibujo = c => icono(DATOS.cortos[c][1]);
document.querySelectorAll("[data-ilus]").forEach(x => x.innerHTML = ILUSTRACIONES[x.dataset.ilus]);
const barra = (v, k = "") => `<span class="pista"><i style="--v:${v}"${k && ` class="${k}"`}></i></span>`;
const suma = (filas, fn) => filas.reduce((t, x) => t + fn(x), 0);

/* EFE y EFI */
const factores = (id, filas, gA, nA, gB, nB) => {
  const bloque = (g, n) => {
    const x = filas.filter(r => r[0][0] === g);
    return x.map(([c, t, p, k]) => `<tr><td class="cod">${c}</td><td>${t}</td><td class="n">${f2(p)}</td><td class="n">${k}</td><td class="n">${f2(p * k)}</td></tr>`).join("") +
      `<tr class="suma"><td></td><td>${n}</td><td class="n">${f2(suma(x, r => r[2]))}</td><td></td><td class="n">${f2(suma(x, r => r[2] * r[3]))}</td></tr>`;
  };
  const total = suma(filas, r => r[2] * r[3]);
  $("#tabla-" + id).innerHTML = `<table><thead><tr><th></th><th>Factor</th><th class="n">Peso</th><th class="n">Calif.</th><th class="n">Pond.</th></tr></thead><tbody>${bloque(gA, nA)}${bloque(gB, nB)}<tr class="final"><td></td><td>Total</td><td class="n">${f2(suma(filas, r => r[2]))}</td><td></td><td class="n">${f2(total)}</td></tr></tbody></table>`;
  $("#lee-" + id).insertAdjacentHTML("afterbegin", `<span class="total">${f2(total)}</span><div class="escala"><b></b><i style="left:${(total - 1) / 3 * 100}%"></i><span style="left:0">1.00</span><span style="left:50%">2.50 promedio</span><span style="left:100%">4.00</span></div>`);
  const max = Math.max(...filas.map(r => r[2]));
  const grupo = (g, n, k) => `<h4>${n}</h4><ul class="${k} crece">${filas.filter(r => r[0][0] === g).map(([c, , w, v], n) => `<li style="--n:${n}">${dibujo(c)}<span>${corto(c)}</span>${barra(w / max, v === 4 || v === 1 ? "fuerte" : "")}<b>${Math.round(w * 100)} %</b></li>`).join("")}</ul>`;
  $("#barras-" + id).innerHTML = grupo(gA, nA, "pro") + grupo(gB, nB, "contra") + `<p class="nota">La barra es el peso del factor. El color intenso marca los de mayor impacto (calificación 4 o 1).</p>`;
  return total;
};
const efe = factores("efe", DATOS.efe, "O", "Oportunidades", "A", "Amenazas");
const efi = factores("efi", DATOS.efi, "F", "Fortalezas", "D", "Debilidades");

/* MPC */
$("#tabla-mpc").innerHTML = `<table><thead><tr><th>Factor clave</th><th class="n">Peso</th><th class="n">Yape</th><th class="n">Plin</th><th class="n">BIM</th></tr></thead><tbody>${DATOS.mpc.map(r => `<tr><td>${r[0]}</td><td class="n">${f2(r[1])}</td>${[2, 3, 4].map(i => `<td class="n">${f2(r[1] * r[i])}</td>`).join("")}</tr>`).join("")}<tr class="final"><td>Total</td><td class="n">1.00</td>${[2, 3, 4].map(i => `<td class="n">${f2(suma(DATOS.mpc, r => r[1] * r[i]))}</td>`).join("")}</tr></tbody></table>`;

$("#podio").innerHTML = ["Yape", "Plin", "BIM"].map((n, i) => { const t = suma(DATOS.mpc, r => r[1] * r[i + 2]); return `<div class="fila${i ? "" : " gana"}"><span>${n}</span>${barra(t / 4)}<b>${f2(t)}</b></div>`; }).join("");
$("#podio").className = "crece";

/* FODA */
const nombres = Object.fromEntries([...DATOS.efe, ...DATOS.efi].map(r => [r[0], r[1]]));
const verFoda = g => {
  $("#foda").innerHTML = DATOS.foda.filter(r => r[0].startsWith(g)).map(([c, x, t], n) =>
    `<li style="--n:${n}"><b>${c}</b><div>${t}<small>${x.split(" ").map(k => `<span class="cruce">${dibujo(k)}${corto(k)}</span>`).join("")}</small></div></li>`).join("");
  document.querySelectorAll("#filtros button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === g));
};
document.querySelectorAll("#filtros button").forEach(b => { b.insertAdjacentHTML("afterbegin", icono(b.dataset.i)); b.addEventListener("click", () => verFoda(b.dataset.f)); });
verFoda("FO");

/* PEyEA */
const prom = k => { const x = DATOS.peyea[k][1]; return suma(x, r => r[1]) / x.length; };
const px = prom("FI") + prom("VC"), py = prom("FF") + prom("EA");
$("#dim").innerHTML = Object.entries(DATOS.peyea).map(([k, [n, x]]) => `<table><thead><tr><th>${n} (${k})</th><th class="n">${f2(prom(k)).replace("-", "−")}</th></tr></thead><tbody>${x.map(r => `<tr><td>${r[0]}</td><td class="n">${String(r[1]).replace("-", "−")}</td></tr>`).join("")}</tbody></table>`).join("");
$("#dims").className = "crece";
$("#dims").innerHTML = Object.entries(DATOS.peyea).map(([k, [n]]) => `<div class="fila${prom(k) > 0 ? " gana" : ""}"><span>${n}</span>${barra(Math.abs(prom(k)) / 6)}<b>${f2(prom(k)).replace("-", "−")}</b></div>`).join("");
$("#lee-peyea").textContent = `La industria (FI) y la ventaja competitiva (VC) dan ${f2(px)} en el eje X. La solidez financiera (FF) y el entorno (EA) dan ${f2(py)} en el eje Y. Ambos son positivos, así que conviene crecer.`;

/* BCG */
const ing = suma(DATOS.bcg, r => r[1]);
$("#tabla-bcg").innerHTML = `<table><thead><tr><th></th><th>Línea</th><th class="n">Ingresos</th><th class="n">Cuota rel.</th><th class="n">Crec.</th></tr></thead><tbody>${DATOS.bcg.map((r, i) => `<tr><td class="cod">${i + 1}</td><td>${r[0]}<br><span class="nota">${r[4]}</span></td><td class="n">${r[1]} %</td><td class="n">${f2(r[2])}</td><td class="n">${r[3]} %</td></tr>`).join("")}</tbody></table>`;
$("#lineas").innerHTML = DATOS.bcg.map((r, i) => `<li><b class="${r[4].split(" ")[0].toLowerCase()}">${i + 1}</b>${r[0]}<small>${r[4]}</small></li>`).join("");
$("#lee-bcg").textContent = `Conviene invertir en ellas, cuidar las transferencias y evaluar marketplace y Bolivia. En conjunto, el portafolio se ubica como estrella: ${f2(suma(DATOS.bcg, r => r[1] * r[2]) / ing)} de participación relativa y ${(suma(DATOS.bcg, r => r[1] * r[3]) / ing + 1e-9).toFixed(1)} % de crecimiento ponderado.`;
$("#lee-ie").textContent = `Los factores internos suman ${f2(efi)} y los externos ${f2(efe)}. Los dos están en el nivel medio, de 2.00 a 2.99.`;

/* MPEC */
const pesos = Object.fromEntries([...DATOS.efe, ...DATOS.efi].map(r => [r[0], r[2]]));
const pa = structuredClone(DATOS.mpec), alt = Object.keys(DATOS.alternativas);
const spta = t => alt.map((_, i) => suma(Object.keys(t), k => pesos[k] * t[k][i]));
const base = spta(DATOS.mpec);
$("#marcador").innerHTML = alt.map(a => `<div class="fila"><span>${DATOS.alternativas[a]}</span>${barra(0)}<b></b></div>`).join("");
const filas = [...document.querySelectorAll("#marcador .fila")];
$("#escenarios").innerHTML = DATOS.escenarios.map(e => `<button type="button" aria-pressed="false">${e[0]}</button>`).join("");
const botones = [...document.querySelectorAll("#escenarios button")];
const pintar = (esc = -1) => {
  const s = spta(pa), m = Math.max(...s), g = alt.filter((_, i) => m - s[i] < 1e-6);
  filas.forEach((f, i) => {
    f.classList.toggle("gana", g.includes(alt[i]));
    f.querySelector("i").style.setProperty("--v", s[i] / 8); f.querySelector("b").textContent = f2(s[i]);
  });
  botones.forEach((b, i) => b.setAttribute("aria-pressed", i === esc));
  const otro = Math.max(...s.filter(v => m - v > 1e-6)), cambio = Object.keys(pa).some(k => pa[k].some((v, i) => v !== DATOS.mpec[k][i]));
  const gana = DATOS.alternativas[g[0]];
  $("#veredicto").textContent = g.length > 1 ? `Empate entre ${g.map(a => DATOS.alternativas[a].toLowerCase()).join(" y ")}.` :
    !cambio ? `${gana} gana por ${f2(m - otro)} puntos con los puntajes del informe.` :
    g[0] === alt[base.indexOf(Math.max(...base))] ? `La decisión se mantiene: ${gana.toLowerCase()} gana por ${f2(m - otro)}.` : `La decisión cambia: ahora gana ${gana.toLowerCase()} por ${f2(m - otro)}.`;
  $("#restablecer").disabled = !cambio;
};
const tablaMpec = () => {
  $("#mpec").innerHTML = `<table><thead><tr><th></th><th>Factor</th><th class="n">Peso</th><th class="n">Penetr.</th><th class="n">Product.</th><th class="n">Mercad.</th></tr></thead><tbody>${Object.keys(pa).map(k => `<tr${DATOS.clave.includes(k) ? "" : ` class="extra"`}><td class="cod">${dibujo(k)}</td><td>${corto(k)}</td><td class="n">${f2(pesos[k])}</td>${alt.map((a, i) => `<td class="n"><select id="pa-${k}-${a}" data-k="${k}" data-i="${i}" aria-label="${corto(k)}, ${DATOS.alternativas[a]}">${[0, 1, 2, 3, 4].map(v => `<option value="${v}"${v === pa[k][i] ? " selected" : ""}>${v || "–"}</option>`).join("")}</select></td>`).join("")}</tr>`).join("")}</tbody></table>`;
};
$("#mpec").addEventListener("change", e => {
  const { k, i } = e.target.dataset; pa[k][i] = +e.target.value;
  e.target.classList.toggle("cambio", pa[k][i] !== DATOS.mpec[k][i]); pintar();
});
const probar = (cambios, esc) => {
  Object.keys(pa).forEach(k => pa[k] = [...(cambios[k] || DATOS.mpec[k])]);
  document.querySelectorAll("#mpec select").forEach(x => {
    const { k, i } = x.dataset; x.value = pa[k][i]; x.classList.toggle("cambio", pa[k][i] !== DATOS.mpec[k][i]);
  });
  pintar(esc);
};
$("#restablecer").addEventListener("click", () => probar({}));
botones.forEach((b, i) => b.addEventListener("click", () => b.getAttribute("aria-pressed") === "true" ? probar({}) : probar(DATOS.escenarios[i][1], i)));
tablaMpec(); pintar();
$("#todos").addEventListener("click", e => {
  const si = $("#mpec").classList.toggle("todo");
  e.target.textContent = si ? "Mostrar solo los factores clave" : "Mostrar los 26 factores"; e.target.setAttribute("aria-expanded", si);
});

/* Ejes, presupuesto y Kotter */
const num = n => n.toLocaleString("en-US");
const visual = v => {
  if (!v) return "";
  if (v.de10) return `<div class="diez">${Array.from({ length: 10 }, (_, i) => icono(v.ico).replace('"ico"', i < v.de10 ? '"ico ok"' : '"ico"')).join("")}</div>`;
  if (v.mes) return `<div class="mes">${"<i></i>".repeat(30)}</div><div class="pie"><span>30 días de servicio</span><span>máx. ${((100 - v.mes) / 100 * 30 * 1440).toFixed(1)} min de caída</span></div>`;
  if (v.min) return `${barra(v.min / 60)}<div class="pie"><span>0</span><span>1 hora</span></div>`;
  if (v.n) return `<div class="unid">${icono(v.ico).repeat(v.n)}</div>`;
  const m = Math.max(v.de, v.a), paso = (t, x) => `<div class="paso"><span>${t}</span>${barra(x / m)}<b>${num(x)}${v.u}</b></div>`;
  return paso(v.hoy || "2026", v.de) + paso("2027", v.a);
};
const foto = (i, k = "") => `<img src="img/eje${i + 1}.webp" width="918" height="1147" alt="" loading="lazy"${k}>`;
$("#ejes").innerHTML = DATOS.ejes.map((e, i) => `<article class="paso-eje" data-eje="${i}">${foto(i)}<h3>${e.nombre}</h3><p>${e.objetivo}</p><ul class="metas crece">${e.metas.map(m => `<li><b class="meta${m[2].length > 12 ? " texto" : ""}">${m[2]}</b><div><h4>${m[0]}</h4><p class="nota">${m[1]}</p></div><div class="figura" aria-hidden="true">${visual(m[3])}</div></li>`).join("")}</ul></article>`).join("");
/* La imagen fija cambia con el eje que se está leyendo */
$("#vitrina").innerHTML = DATOS.ejes.map((e, i) => foto(i, i ? "" : ' class="ya"')).join("") + `<div><b></b><span></span></div>`;
const verEje = i => {
  $("#vitrina").querySelectorAll("img").forEach((x, j) => x.classList.toggle("ya", j <= i));
  $("#vitrina b").textContent = DATOS.ejes[i].pct + " %"; $("#vitrina span").textContent = `del presupuesto de TI para ${DATOS.ejes[i].nombre.toLowerCase().replace(" ia", " IA")}`;
};
verEje(0);
const pasos = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && verEje(+e.target.dataset.eje)), { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("[data-eje]").forEach(x => pasos.observe(x));
const tonos = ["#0b0810", "#742284", "#0b7d76", "#80599b", "#5c5266"], partidas = [...DATOS.ejes, DATOS.otrosGastos];
$("#reparto").innerHTML = partidas.map((p, i) => `<span style="width:${p.pct}%;background:${tonos[i]}">${p.pct >= 10 ? p.pct + " %" : ""}</span>`).join("");
$("#leyenda").innerHTML = partidas.map((p, i) => `<li><i style="background:${tonos[i]}"></i><b>${p.pct} %</b> ${p.nombre}<small>${p.gasto}</small></li>`).join("");
$("#kotter").innerHTML = DATOS.kotter.map(k => `<li><h4>${k[0]}</h4><p>${k[1]}</p></li>`).join("");

/* Pestañas (clic, flechas, inicio y fin) */
addEventListener("keydown", () => document.documentElement.classList.add("teclado"));
addEventListener("pointerdown", () => document.documentElement.classList.remove("teclado"));
document.querySelectorAll("[data-pestanas]").forEach((g, n) => {
  const b = [...g.querySelectorAll(".pestanas button")], p = [...g.children].filter(x => x.classList.contains("panel"));
  const ver = (i, foco) => b.forEach((x, j) => {
    x.setAttribute("aria-selected", i === j); x.tabIndex = i === j ? 0 : -1; p[j].hidden = i !== j;
    if (i === j && foco) { x.focus(); x.scrollIntoView({ block: "nearest", inline: "nearest" }); }
  });
  b.forEach((x, i) => {
    x.type = "button"; x.role = "tab"; x.id = `t${n}-${i}`; x.setAttribute("aria-controls", `p${n}-${i}`);
    p[i].id = `p${n}-${i}`; p[i].setAttribute("role", "tabpanel"); p[i].setAttribute("aria-labelledby", x.id);
    x.addEventListener("click", () => ver(i));
    x.addEventListener("keydown", e => {
      const d = { ArrowRight: (i + 1) % b.length, ArrowLeft: (i + b.length - 1) % b.length, Home: 0, End: b.length - 1 }[e.key];
      if (d !== undefined) { e.preventDefault(); ver(d, true); }
    });
  });
  ver(0);
});

/* Menú: bloque activo y contraste según el fondo */
const enlaces = [...document.querySelectorAll(".bloques a")], cursor = $(".cursor"), barraMenu = $(".barra");
const marcar = id => {
  enlaces.forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  const a = enlaces.find(x => x.hash === "#" + id);
  cursor.style.width = (a ? a.offsetWidth : 0) + "px";
  if (a) cursor.style.transform = `translateX(${a.offsetLeft}px)`;
};
const grupos = { cambio: "implementacion", "": "yape" };
const vista = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && marcar(grupos[e.target.id] || e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
const fondo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && barraMenu.classList.toggle("sobre-claro", !e.target.matches(".oscuro,.inicio"))), { rootMargin: "-36px 0px -95% 0px" });
document.querySelectorAll("main > section").forEach(x => { vista.observe(x); fondo.observe(x); });
$(".menu nav").addEventListener("click", () => $(".menu").open = false);
addEventListener("keydown", e => e.key === "Escape" && ($(".menu").open = false));

/* Tarjeta de la portada: recorre los tres resultados una vez y se detiene */
const orden = alt.map((a, i) => [DATOS.alternativas[a], base[i]]).sort((a, b) => b[1] - a[1]);
$("#estado").innerHTML = `<header><span>Resultado de la MPEC <span id="cual"></span></span><button type="button">Siguiente</button></header><strong><span></span><b></b></strong>${barra(0)}`;
let turno = 0, pausa;
const mostrar = n => {
  turno = n % 3; const [t, v] = orden[turno];
  $("#cual").textContent = `${turno + 1}/3`; $("#estado strong span").textContent = t; $("#estado b").textContent = f2(v);
  $("#estado i").style.setProperty("--v", v / 8);
};
mostrar(0);
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) pausa = setInterval(() => { mostrar(turno + 1); if (!turno) clearInterval(pausa); }, 3500);
$("#estado button").addEventListener("click", () => { clearInterval(pausa); mostrar(turno + 1); });
["pointerenter", "focusin"].forEach(t => $("#estado").addEventListener(t, () => clearInterval(pausa)));

/* Frase: cada palabra se enciende al bajar */
const partir = n => [...n.childNodes].forEach(c => {
  if (c.nodeType === 1) return partir(c);
  c.replaceWith(...c.data.split(/(\s+)/).map(w => { if (!w.trim()) return w; const x = document.createElement("span"); x.className = "p"; x.style.display = "inline-block"; x.textContent = w; return x; }));
});
partir($(".grande"));

/* Carrusel de la historia */
const carril = $("#carril"), antes = $("#antes"), despues = $("#despues");
const mover = d => carril.scrollBy({ left: d * (carril.children[1].offsetLeft - carril.children[0].offsetLeft), behavior: document.documentElement.classList.contains("teclado") ? "auto" : "smooth" });
antes.addEventListener("click", () => mover(-1)); despues.addEventListener("click", () => mover(1));
const medir = () => {
  const max = carril.scrollWidth - carril.clientWidth, q = max > 1 ? carril.scrollLeft / max : 1;
  $("#avance").style.setProperty("--v", .25 + q * .75); antes.disabled = q < .01; despues.disabled = q > .99;
};
carril.addEventListener("scroll", medir, { passive: true }); new ResizeObserver(medir).observe(carril);

/* Las tres cifras abren su matriz */
document.querySelectorAll("[data-ver]").forEach(a => {
  a.querySelector("b").textContent = f2([efe, efi, suma(DATOS.mpc, r => r[1] * r[2])][a.dataset.ver]);
  a.addEventListener("click", () => document.querySelectorAll("#info [role=tab]")[a.dataset.ver].click());
});

/* Las barras crecen la primera vez que se ven */
const crecer = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); crecer.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll(".crece, .tapa, #convergencia").forEach(x => crecer.observe(x));

Graficos.iniciar({ px, py, efe, efi, spta: Object.fromEntries(alt.map((a, i) => [a, f2(base[i])])) });
}
