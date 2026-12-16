/* Todas las cifras del plan están aquí.
   Los valores ponderados y los totales NO se escriben: la página los calcula
   (peso × calificación). Cambia un número y se actualiza en todas partes. */
const DATOS = {
  // [código, factor, peso, calificación]
  efe: [
    ["O1", "Población aún sin bancarizar: cerca de un tercio de los adultos", 0.12, 4],
    ["O2", "Rápida adopción de pagos digitales: 73.6 % de los pagos de bajo valor", 0.10, 4],
    ["O3", "Demanda de microcrédito digital sin atender", 0.10, 4],
    ["O4", "Progreso de la IA, la analítica y la nube", 0.08, 4],
    ["O5", "Interoperabilidad impulsada por el BCRP", 0.08, 3],
    ["O6", "Expansión regional con un modelo ya probado en Bolivia", 0.07, 3],
    ["O7", "Norma de 2025 que permite pagar sueldos con billeteras", 0.05, 3],
    ["A1", "Aumento del fraude digital", 0.10, 1],
    ["A2", "Mayor competencia de Plin, BIM y fintechs", 0.08, 1],
    ["A3", "Regulación más exigente del BCRP y la SBS", 0.07, 2],
    ["A4", "Inestabilidad política y económica", 0.05, 2],
    ["A5", "Riesgo de morosidad si la economía se desacelera", 0.05, 2],
    ["A6", "Fallas de infraestructura externa", 0.05, 2]
  ],
  efi: [
    ["F1", "Liderazgo de mercado con 16.7 millones de usuarios activos", 0.12, 4],
    ["F2", "Plataforma escalable en la nube, multirregión", 0.10, 4],
    ["F3", "Afiliación solo con DNI, sin cuenta bancaria", 0.08, 4],
    ["F4", "Respaldo financiero y regulatorio del BCP y Credicorp", 0.08, 4],
    ["F5", "Superapp con amplia oferta y red de comercios", 0.08, 4],
    ["F6", "Datos transaccionales y capacidad de IA", 0.08, 3],
    ["F7", "Cultura ágil y talento tecnológico", 0.06, 3],
    ["D1", "Cuentas expuestas al fraude y la suplantación", 0.10, 1],
    ["D2", "Caídas del servicio en momentos de alta demanda", 0.08, 1],
    ["D3", "Dependencia tecnológica y organizativa del BCP", 0.06, 2],
    ["D4", "Atención al usuario poco personalizada", 0.06, 2],
    ["D5", "Cartera de créditos reciente y sin historial", 0.05, 2],
    ["D6", "Rentabilidad todavía en consolidación", 0.05, 2]
  ],
  // [factor, peso, Yape, Plin, BIM]
  mpc: [
    ["Usuarios activos y efecto red", 0.18, 4, 3, 2],
    ["Variedad de servicios", 0.15, 4, 2, 2],
    ["Seguridad y prevención de fraude", 0.15, 3, 3, 2],
    ["Disponibilidad de la plataforma", 0.12, 3, 3, 2],
    ["Red de comercios y pagos QR", 0.12, 4, 3, 2],
    ["Acceso sin cuenta bancaria", 0.10, 4, 1, 4],
    ["Respaldo financiero y marca", 0.10, 4, 3, 2],
    ["Innovación tecnológica", 0.08, 4, 2, 2]
  ],
  // [código, factores que cruza, estrategia]
  foda: [
    ["FO1", "F1 F3 O1 O2", "Aprovechar la base de usuarios y el registro con DNI para atraer a personas sin bancarizar e incrementar los pagos digitales."],
    ["FO2", "F2 F6 O3 O4", "Evaluar el riesgo con IA a partir de las transacciones y ofrecer microcréditos a personas y mypes sin historial."],
    ["FO3", "F1 F5 O5 O7", "Extender el pago con QR y el abono de sueldos mediante la red de comercios y la interoperabilidad."],
    ["FO4", "F2 F4 F7 O6", "Adaptar la plataforma y lo aprendido en Bolivia a otros países de la región, con apoyo de Credicorp."],
    ["FA1", "F2 F6 A1", "Combinar datos, nube e IA para reconocer suplantaciones en tiempo real y reducir el fraude."],
    ["FA2", "F5 F7 A2", "Encargar a los squads nuevos servicios que distingan la superapp de Plin, BIM y las fintechs."],
    ["FA3", "F4 A3", "Usar la experiencia regulatoria del BCP para prepararse ante nuevas normas de la SBS y el BCRP."],
    ["FA4", "F2 A6", "Sumar proveedores de respaldo de nube y telecomunicaciones al despliegue multirregión."],
    ["DO1", "D1 O4", "Proteger el acceso a las cuentas con biometría y alertas inteligentes apoyadas en IA."],
    ["DO2", "D2 O2 O4", "Preparar la plataforma para los picos con autoescalado, pruebas de carga y monitoreo SRE."],
    ["DO3", "D4 O1 O4", "Ofrecer atención guiada con un asistente de IA a personas con poca experiencia digital."],
    ["DO4", "D6 O3 O5 O7", "Ampliar los ingresos con microcréditos, pagos a comercios y pago de sueldos."],
    ["DA1", "D1 A1", "Reducir las pérdidas por fraude con un SOC 24/7 y campañas de orientación."],
    ["DA2", "D2 A6", "Probar los planes de continuidad y recuperación para limitar el efecto de las caídas."],
    ["DA3", "D5 A4 A5", "Fijar topes de crédito y vigilar la morosidad para proteger la cartera."],
    ["DA4", "D3 A6", "Separar los servicios críticos del BCP mediante APIs y microservicios propios."]
  ],
  peyea: {
    FF: ["Fortaleza financiera", [["Rendimiento sobre la inversión", 5], ["Liquidez", 5], ["Capital de trabajo", 5], ["Flujo de capital", 4], ["Riesgo del negocio", 4]]],
    FI: ["Fortaleza industrial", [["Potencial de crecimiento", 6], ["Potencial de utilidades", 5], ["Estabilidad financiera", 5], ["Conocimiento tecnológico", 5], ["Utilización de recursos", 5], ["Facilidad de ingreso", 4]]],
    EA: ["Estabilidad ambiental", [["Cambios tecnológicos", -4], ["Tasa de inflación", -2], ["Variación de la demanda", -2], ["Precios de la competencia", -2], ["Barreras de ingreso", -1], ["Presión competitiva", -4]]],
    VC: ["Ventaja competitiva", [["Participación en el mercado", -1], ["Calidad del producto", -2], ["Lealtad de los clientes", -2], ["Conocimiento tecnológico", -1], ["Control sobre proveedores", -3]]]
  },
  // [línea, % de ingresos, participación relativa, % de crecimiento, cuadrante]
  bcg: [
    ["Transferencias P2P y servicios", 15, 1.60, 6, "Vaca lechera"],
    ["Pagos QR a comercios", 30, 1.40, 25, "Estrella"],
    ["Créditos digitales", 28, 1.20, 35, "Estrella"],
    ["Marketplace y otros", 17, 0.20, 15, "Interrogante"],
    ["Yape Bolivia", 10, 0.70, 30, "Interrogante"]
  ],
  matrices: ["FODA", "PEyEA", "BCG", "IE", "Principal"],
  // 1 = la matriz recomienda la estrategia (mismo orden que "matrices")
  coincidencias: [
    ["Desarrollo de productos", [1, 1, 1, 1, 1], "E2"],
    ["Penetración de mercado", [1, 1, 1, 1, 1], "E1"],
    ["Desarrollo de mercados", [1, 1, 1, 0, 1], "E3"],
    ["Integración hacia atrás", [1, 1, 1, 0, 1]],
    ["Integración hacia delante", [0, 1, 1, 0, 1]],
    ["Integración horizontal", [0, 1, 1, 0, 1]],
    ["Diversificación concéntrica", [0, 1, 1, 0, 1]],
    ["Diversificación horizontal", [1, 1, 0, 0, 0]],
    ["Diversificación de conglomerados", [0, 1, 0, 0, 0]]
  ],
  alternativas: { E1: "Penetración de mercado", E2: "Desarrollo de productos", E3: "Desarrollo de mercados" },
  // puntajes de atractivo [E1, E2, E3]; 0 = el factor no diferencia las alternativas
  mpec: {
    O1: [4, 3, 2], O2: [4, 2, 2], O3: [2, 4, 2], O4: [2, 4, 3], O5: [4, 2, 1], O6: [1, 2, 4], O7: [4, 2, 1],
    A1: [2, 4, 2], A2: [3, 4, 3], A3: [3, 2, 2], A4: [2, 2, 3], A5: [3, 1, 2], A6: [0, 0, 0],
    F1: [4, 3, 2], F2: [3, 4, 4], F3: [4, 2, 3], F4: [3, 3, 4], F5: [3, 4, 2], F6: [2, 4, 2], F7: [2, 4, 3],
    D1: [2, 4, 1], D2: [2, 3, 1], D3: [0, 0, 0], D4: [2, 3, 2], D5: [3, 1, 2], D6: [3, 4, 2]
  },
  ejes: [
    { nombre: "Seguridad y confianza", ico: "escudo", foda: "FA1, DO1, DA1", pct: 30, gasto: "Motor antifraude, biometría, SOC y auditorías",
      objetivo: "Proteger las cuentas y reducir el fraude con IA en tiempo real, autenticación biométrica y un centro de operaciones de seguridad (SOC) 24/7.",
      metas: [["Activar el motor que detecta fraudes con IA en tiempo real", "Monto defraudado por cada millón de soles", "−30 %", { de: 100, a: 70, u: " %", hoy: "Línea base" }], ["Aplicar biometría a las operaciones de riesgo", "Usuarios activos con biometría", "≥ 70 %", { de10: 7, ico: "persona" }], ["Iniciar la operación del SOC 24/7", "Tiempo medio de respuesta a incidentes críticos", "< 30 min", { min: 30 }]] },
    { nombre: "Disponibilidad", ico: "nube", foda: "DO2, DA2, DA4, FA4", pct: 30, gasto: "Nube, redundancia, monitoreo y simulacros",
      objetivo: "Mantener la aplicación disponible en picos de demanda con autoescalado, monitoreo SRE, proveedores de respaldo y recuperación ante desastres.",
      metas: [["Automatizar el ajuste de capacidad y probar la carga", "Disponibilidad mensual del servicio", "≥ 99.95 %", { mes: 99.95 }], ["Vigilar la plataforma con prácticas SRE", "Tiempo medio de recuperación ante caídas", "< 15 min", { min: 15 }], ["Poner a prueba el plan de recuperación ante desastres", "Simulacros realizados al año", "≥ 2", { n: 2, ico: "escudo" }]] },
    { nombre: "Crédito digital con IA", ico: "moneda", foda: "FO2, DA3, DO4", pct: 22, gasto: "Ingeniería de datos, scoring y cómputo",
      objetivo: "Ampliar el microcrédito para personas y mypes sin historial mediante modelos basados en datos, con la morosidad bajo control.",
      metas: [["Mejorar la evaluación crediticia con datos transaccionales", "Clientes con créditos desembolsados (5.6 M a junio de 2026)", "8 M", { de: 5.6, a: 8, u: " M" }], ["Ampliar el saldo de la cartera de microcréditos", "Saldo de cartera (S/ 1,800 M a junio de 2026)", "S/ 2,800 M", { de: 1800, a: 2800, u: " M" }], ["Controlar el riesgo de la cartera", "Índice de morosidad", "Límite de Riesgos del BCP"]] },
    { nombre: "Superapp y adopción", ico: "celular", foda: "FA2, DO3, DO4, FO1, FO3", pct: 13, gasto: "Nuevos servicios, asistente virtual y difusión",
      objetivo: "Ampliar la oferta y el uso de pagos QR, pago de sueldos y asistente virtual, con énfasis en la población sin bancarizar.",
      metas: [["Incrementar la cantidad de usuarios activos", "Usuarios activos mensuales (16.7 M a junio de 2026)", "18 M", { de: 16.7, a: 18, u: " M" }], ["Publicar nuevos servicios en la superapp", "Servicios nuevos en producción", "≥ 3", { n: 3, ico: "celular" }], ["Integrar un asistente virtual basado en IA", "Consultas resueltas sin intervención humana", "≥ 60 %", { de10: 6, ico: "chat" }]] }
  ],
  otrosGastos: { ico: "equipo", nombre: "Capacitación y cambio", pct: 5, gasto: "Formación y comunicación interna" },
  kotter: [
    ["Crear sentido de urgencia", "Mostrar cómo el fraude y las caídas dañan la confianza del usuario."],
    ["Formar la coalición guía", "Reunir al CEO, líderes de tribu, Seguridad, Tecnología, Riesgos y al BCP."],
    ["Crear la visión del cambio", "Difundir la visión al 2030 junto con los cuatro ejes."],
    ["Comunicar la visión", "Usar reuniones, canales internos y tableros."],
    ["Eliminar obstáculos", "Reducir dependencias del BCP y agilizar aprobaciones."],
    ["Lograr victorias a corto plazo", "Activar biometría y alertas antifraude en seis meses."],
    ["Consolidar los avances", "Adoptar en los demás squads lo que funcionó."],
    ["Anclar el cambio en la cultura", "Evaluar el desempeño con indicadores de seguridad y disponibilidad."]
  ],
  // nombre corto e ícono de cada factor, para los gráficos
  cortos: {
    O1: ["Población sin bancarizar", "persona"], O2: ["Auge de pagos digitales", "celular"], O3: ["Demanda de microcrédito", "moneda"], O4: ["IA, analítica y nube", "chip"], O5: ["Interoperabilidad", "enlace"], O6: ["Expansión regional", "globo"], O7: ["Pago de sueldos", "billete"],
    A1: ["Fraude digital", "alerta"], A2: ["Más competencia", "bandera"], A3: ["Regulación exigente", "balanza"], A4: ["Inestabilidad del país", "banco"], A5: ["Morosidad", "baja"], A6: ["Fallas externas", "rayo"],
    F1: ["Liderazgo de mercado", "corona"], F2: ["Nube escalable", "nube"], F3: ["Registro solo con DNI", "dni"], F4: ["Respaldo del BCP", "banco"], F5: ["Superapp y comercios", "tienda"], F6: ["Datos e IA", "datos"], F7: ["Cultura ágil", "equipo"],
    D1: ["Exposición al fraude", "alerta"], D2: ["Caídas del servicio", "rayo"], D3: ["Dependencia del BCP", "enlace"], D4: ["Atención poco personal", "chat"], D5: ["Cartera reciente", "moneda"], D6: ["Rentabilidad en proceso", "sube"]
  },
  // escenarios de prueba: [nombre, cambios de puntaje]
  escenarios: [
    ["Yape pierde su ventaja en IA", { O4: [2, 1, 3], F6: [2, 1, 2] }],
    ["El microcrédito deja de ser atractivo", { O3: [2, 1, 2] }],
    ["Otros países se vuelven más atractivos", { O1: [4, 3, 4], O2: [4, 2, 4] }]
  ],
  // factores que se muestran primero en la MPEC
  clave: ["O1", "O2", "O3", "O4", "A1", "F3", "F6", "D1"]
};
