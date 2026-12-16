/* Gráficos: convergencia, PEyEA e IE en SVG; MPC y BCG con Chart.js. */
const Graficos = {
  iniciar(r) {
    const svg = document.querySelector("#convergencia");
    const dibujar = () => Graficos.convergencia(svg, r.spta);
    new ResizeObserver(dibujar).observe(svg);
    dibujar(); Graficos.peyea(r.px, r.py); Graficos.ie(r.efi, r.efe);
    Chart.defaults.font.family = '"DM Sans", sans-serif';
    Chart.defaults.font.size = 13; Chart.defaults.color = "#4b3a56";
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) Chart.defaults.animation = false;
    document.fonts.ready.then(() => { Graficos.mpc(); Graficos.bcg(); });
  },

  convergencia(svg, spta) {
    const W = svg.clientWidth, H = svg.clientHeight, izq = 74, der = W < 420 ? 196 : 330;
    if (!W) return;
    const x1 = izq, x2 = W - der, yM = i => 46 + i * (H - 92) / 4, yE = i => 20 + i * (H - 40) / 8;
    const orden = DATOS.coincidencias.map((c, j) => [c, j]).reverse();
    let s = "";
    orden.forEach(([[, m, e], j]) => m.forEach((v, i) => {
      if (!v) return;
      const a = yM(i), b = yE(j), c = (x1 + x2) / 2;
      const [col, an, op] = j === 0 ? ["#00d3c5", 3.5, 1] : e ? ["#c79be0", 2, .85] : ["#8c76a0", 1, .55];
      s += `<path pathLength="1" data-l="m${i} e${j}"${j ? "" : ` class="gana"`} d="M${x1} ${a}C${c} ${a} ${c} ${b} ${x2} ${b}" fill="none" stroke="${col}" stroke-width="${an}" opacity="${op}"/>`;
    }));
    DATOS.matrices.forEach((m, i) => s += `<g data-l="M${i}"><circle cx="${x1}" cy="${yM(i)}" r="5" fill="#fff"/><text x="${x1 - 11}" y="${yM(i) + 5}" text-anchor="end">${m}</text><rect class="toca" data-m="${i}" x="0" y="${yM(i) - 22}" width="${x1 + 8}" height="44"/></g>`);
    DATOS.coincidencias.forEach(([n, , e], j) => {
      const y = yE(j);
      s += `<g data-l="E${j}"><circle cx="${x2}" cy="${y}" r="${j ? 5 : 8}" class="${j ? "" : "punto"}" fill="${j ? e ? "#c79be0" : "#8c67a5" : "#00d3c5"}"/>`;
      s += `<text x="${x2 + 14}" y="${y + 5}" style="${e ? "fill:#fff;font-weight:700" : ""}">${W < 420 ? n.replace("Diversificación", "Diversif.") : n}</text>`;
      if (e) s += `<text class="${j ? "" : "punto"}" x="${W < 420 ? x2 + 14 : W}" y="${y + (W < 420 ? 24 : 6)}" text-anchor="${W < 420 ? "start" : "end"}" style="font:500 ${j || W < 420 ? 17 : 22}px 'DM Sans';fill:${j ? "#fff" : "#00d3c5"}">${spta[e]}</text>`;
      s += `<rect class="toca" data-e="${j}" x="${x2 - 8}" y="${y - 20}" width="${der + 8}" height="40"/></g>`;
    });
    svg.innerHTML = s;
    if (!Graficos.trazado) { Graficos.trazado = true; svg.classList.add("traza"); Graficos.mirar(svg); }
  },

  // Al señalar una matriz o una estrategia se destacan solo sus líneas
  mirar(svg) {
    svg.addEventListener("pointerover", e => {
      const { m, e: j } = e.target.dataset, hay = m !== undefined || j !== undefined;
      svg.classList.toggle("mira", hay);
      if (!hay) return;
      svg.querySelectorAll("[data-l]").forEach(x => {
        const l = x.dataset.l, si = l[0] === "M" ? (m !== undefined ? l === "M" + m : DATOS.coincidencias[j][1][l.slice(1)]) :
          l[0] === "E" ? (j !== undefined ? l === "E" + j : DATOS.coincidencias[l.slice(1)][1][m]) : l.split(" ").includes(m !== undefined ? "m" + m : "e" + j);
        x.classList.toggle("on", !!si);
      });
    });
    svg.addEventListener("pointerleave", () => svg.classList.remove("mira"));
  },

  peyea(x, y) {
    const c = 230, u = 33, X = v => c + v * u, Y = v => c - v * u;
    let s = `<rect x="${c}" y="32" width="198" height="198" fill="#e3cfef"/><rect x="32" y="32" width="396" height="396" fill="none" stroke="#cdb0df"/>`;
    for (let i = -5; i < 6; i++) s += `<path d="M${X(i)} ${c - 4}v8M${c - 4} ${Y(i)}h8" stroke="#655470"/>`;
    s += `<path d="M32 ${c}H428M${c} 32V428" stroke="#15101b" stroke-width="1.5"/>`;
    [["Conservadora", 131, 56], ["Intensiva", 329, 56], ["Defensiva", 131, 412], ["Competitiva", 329, 412]].forEach(([t, a, b], i) => s += `<text x="${a}" y="${b}" text-anchor="middle" font-size="16" font-weight="${i === 1 ? 700 : 500}" fill="${i === 1 ? "#15101b" : "#655470"}">${t}</text>`);
    [["FF", c, 22], ["EA", c, 450], ["VC", 16, c + 5], ["FI", 444, c + 5]].forEach(([t, a, b]) => s += `<text x="${a}" y="${b}" text-anchor="middle" font-size="15" font-weight="700" fill="#15101b">${t}</text>`);
    s += `<path d="M${c} ${c}L${X(x)} ${Y(y)}" stroke="#742284" stroke-width="4"/><circle cx="${X(x)}" cy="${Y(y)}" r="10" fill="#742284" stroke="#fff" stroke-width="3"/><text x="${X(x)}" y="${Y(y) - 20}" text-anchor="middle" font-size="16" font-weight="700" fill="#15101b">Yape (${x.toFixed(2)}; ${y.toFixed(2)})</text>`;
    document.querySelector("#g-peyea").innerHTML = s;
  },

  ie(efi, efe) {
    const o = 44, t = 128, rom = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"], col = ["#742284", "#742284", "#cfb0e0", "#742284", "#cfb0e0", "#f1e8f7", "#cfb0e0", "#f1e8f7", "#f1e8f7"];
    const X = v => o + (4 - v) * t, Y = v => 20 + (4 - v) * t;
    let s = rom.map((r, i) => { const x = o + i % 3 * t, y = 20 + (i / 3 | 0) * t; return `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${col[i]}" stroke="#fff" stroke-width="3"/><text x="${x + t - 14}" y="${y + t - 14}" text-anchor="end" font-size="20" font-weight="700" fill="${col[i] === "#742284" ? "#fff" : "#15101b"}">${r}</text>`; }).join("");
    [4, 3, 2, 1].forEach(v => s += `<text x="${X(v)}" y="424" text-anchor="middle" font-size="14" fill="#655470">${v}</text><text x="32" y="${Y(v) + 5}" text-anchor="end" font-size="14" fill="#655470">${v}</text>`);
    s += `<text x="236" y="450" text-anchor="middle" font-size="15" fill="#15101b">Factores internos (EFI)</text><text transform="translate(13 212) rotate(-90)" text-anchor="middle" font-size="15" fill="#15101b">Factores externos (EFE)</text>`;
    s += `<rect x="${o + t}" y="${20 + t}" width="${t}" height="${t}" fill="none" stroke="#15101b" stroke-width="4"/><circle cx="${X(efi)}" cy="${Y(efe)}" r="10" fill="#15101b" stroke="#fff" stroke-width="3"/><text x="${X(efi) + 17}" y="${Y(efe) + 6}" font-size="16" font-weight="700" fill="#15101b">Yape</text>`;
    document.querySelector("#g-ie").innerHTML = s;
  },

  mpc() {
    const serie = (n, i, c, a) => ({ label: n, data: DATOS.mpc.map(r => r[i]), borderColor: c, backgroundColor: a, borderWidth: i === 2 ? 4 : 2, pointBackgroundColor: c, pointRadius: 4 });
    const nombres = [["Usuarios"], ["Variedad de", "servicios"], ["Seguridad"], ["Disponi-", "bilidad"], ["Comercios", "y QR"], ["Acceso sin", "cuenta"], ["Respaldo", "y marca"], ["Innovación"]];
    new Chart("g-mpc", { type: "radar",
      data: { labels: nombres, datasets: [serie("Yape", 2, "#742284", "rgba(116,34,132,.22)"), serie("Plin", 3, "#0b7d76", "rgba(11,125,118,.12)"), serie("BIM", 4, "#b06a2c", "rgba(176,106,44,.08)")] },
      options: { maintainAspectRatio: false, scales: { r: { min: 0, max: 4, ticks: { stepSize: 1, backdropColor: "transparent" }, grid: { color: "#c9abdc" }, angleLines: { color: "#c9abdc" }, pointLabels: { font: { size: 13, weight: 600 }, color: "#15101b" } } },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 14, font: { size: 14 } } }, tooltip: { callbacks: { title: c => DATOS.mpc[c[0].dataIndex][0] } } } } });
  },

  bcg() {
    const col = { Estrella: "#742284", "Vaca lechera": "#0b7d76", Interrogante: "#8c67a5" };
    const fondo = { id: "fondo", beforeDatasetsDraw({ ctx, chartArea: a, scales: { x, y } }) {
      const mx = x.getPixelForValue(1), my = y.getPixelForValue(10);
      ctx.save(); ctx.fillStyle = "#efe4f6"; ctx.fillRect(a.left, a.top, mx - a.left, my - a.top);
      ctx.strokeStyle = "#15101b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(mx, a.top); ctx.lineTo(mx, a.bottom); ctx.moveTo(a.left, my); ctx.lineTo(a.right, my); ctx.stroke();
      ctx.fillStyle = "#15101b"; ctx.font = '600 14px "DM Sans"';
      ctx.fillText("Estrellas", a.left + 8, a.top + 18); ctx.fillText("Vacas lecheras", a.left + 8, a.bottom - 8);
      ctx.textAlign = "right"; ctx.fillText("Interrogantes", a.right - 8, a.top + 18); ctx.fillText("Perros", a.right - 8, a.bottom - 8); ctx.restore();
    }, afterDatasetsDraw(ch) {
      const c = ch.ctx; c.save(); c.fillStyle = "#fff"; c.font = '700 15px "DM Sans"'; c.textAlign = "center"; c.textBaseline = "middle";
      ch.getDatasetMeta(0).data.forEach((p, i) => c.fillText(i + 1, p.x, p.y)); c.restore();
    } };
    new Chart("g-bcg", { type: "bubble", plugins: [fondo],
      data: { datasets: [{ data: DATOS.bcg.map(r => ({ x: r[2], y: r[3], r: Math.sqrt(r[1]) * 4.6 })), backgroundColor: DATOS.bcg.map(r => col[r[4]]), borderColor: "#fff", borderWidth: 2 }] },
      options: { maintainAspectRatio: false,
        scales: { x: { reverse: true, min: 0, max: 2, title: { display: true, text: "Participación relativa en el mercado" }, grid: { display: false } }, y: { min: 0, max: 42, ticks: { stepSize: 10, callback: v => v > 40 ? "" : v + " %" }, title: { display: true, text: "Crecimiento del segmento" }, grid: { display: false } } },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => { const r = DATOS.bcg[c.dataIndex]; return [r[0], `${r[4]}: ${r[1]} % de los ingresos`]; } } } } } });
  }
};
