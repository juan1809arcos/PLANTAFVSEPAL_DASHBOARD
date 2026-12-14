// Sistema Fotovoltaico SEPAL - Constantes del sistema (v2 - Datos reales)

export const SYSTEM = {
  name: "Sistema FV Piloto SEPAL",
  location: "La Riviera, Cra. 33 #20-62, Pasto, Nariño",
  coordinates: { lat: 1.2136, lon: -77.2811 },
  altitude: 2527,
  installer: "INTILED BIC SAS",
  installDate: "2025-10-31",
  contract: "330-331-23-11-46.02-148",
} as const;

export const INVERTER = {
  brand: "Growatt",
  model: "MIN 6000TL-X2",
  serial: "ENR1E9E004",
  datalogger: "XGD6E9A0S9",
  pacNominal: 6000,
  ppvMax: 9000,
  kvaNominal: 6,
  vdcNominal: 360,
  mpptCount: 2,
  maxCurrentPerMPPT: 16,
  maxOutputCurrent: 27.2,
  pf: 0.9,
  thd: 0.03,
  monitoringUrl: "http://server.growatt.com",
  monitoringPlatform: "Growatt ShineServer",
  mobileApp: "ShinePhone",
} as const;

export const PANELS = {
  brand: "Viesolar",
  model: "Panel solar monocristalino bifacial Viesolar 610W",
  count: 12,
  wpPerPanel: 610,
  totalKwp: 7.32,
  cellType: "Monocristalino bifacial (N-type TOPCon)",
  efficiency: 21.3,
  voc: 48.1,
  isc: 16.05,
  vmp: 39.77,
  imp: 15.34,
  cellsPerModule: 144,
  noct: 45,
  tempCoefVoc: -0.24,
  tempCoefIsc: 0.04,
  tempCoefPmax: -0.29,
  dimensions: { length: 2278, width: 1134, thickness: 30 },
  weight: 27,
  tolerance: 3,
  warranty: { years12: 90, years25: 86.5 },
} as const;

export const STRINGS = {
  count: 2,
  modulesPerString: 6,
  structure: { length: 7.0, width: 3.0 },
  rowSpacing: 0.4,
  panelSpacing: 0.05,
  cableLengthString1: 57.2,
  cableLengthString2: 52.1,
  cableCaliber: "4 mm² (PV solar)",
  vMaxPerString: 288.6,
  dcAcRatio: 1.22,
} as const;

// === PRECIO VIGENTE DEL kWh EN COLOMBIA (2026) ===
// Basado en tarifas comerciales vigentes: ~$1,000 COP/kWh
// Fuente: Minenergía 2026, tarifas EPM/Enel
export const ENERGY_TARIFF_COP = 1000; // COP/kWh (tarifa comercial vigente 2026)

// Factor de emisión CO2 para Colombia (grid eléctrico)
// Fuente: XM/UPME - Factor de emisión promedio Colombia
export const CO2_FACTOR = 0.111; // kg CO2/kWh

// === CONSUMO MENSUAL DEL EDIFICIO SEPAL (kWh) ===
// Datos reales del archivo Consumo_Energetico_SEPAL_v3
export const CONSUMPTION = {
  2024: [1097, 1060, 1046, 1058, 1084, 1009, 990, 1137, 997, 1060, 1061, 941],
  2025: [1080, 1147, 1028, 1045, 997, 1018, 1079, 960, 1075, 1172, 816, 948],
  2026: [0, 553, 626, 625, 581, 577, 577, 0, 0, 0, 0, 0], // Solo hasta Julio
  avgMonthly: [1088, 920, 900, 909, 887, 868, 1034, 1048, 1036, 1116, 938, 944],
} as const;

export const MONTHS = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
] as const;

export const MONTHS_FULL = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
] as const;

// === GENERACIÓN REAL MEDIDA POR EL INVERSOR (kWh por mes) ===
// Datos extraídos de los archivos Excel de Growatt
export const GENERATION_REAL = {
  julio: {
    mes: "Julio 2026",
    diasMedidos: 19, // 10 al 28 de Julio
    kWhTotal: 401.11,
    kWhDiario: 21.11,
    consumoMes: 577, // kWh consumo Julio 2026
    diferencia: 577 - 401.11, // Déficit: 175.89 kWh
    cobertura: (401.11 / 577) * 100, // 69.5%
  },
  noviembre: {
    mes: "Noviembre 2026",
    diasMedidos: 30,
    kWhTotal: 642.42,
    kWhDiario: 21.41,
    consumoMes: 816, // kWh consumo Nov 2025 (proxy, 2026 no disponible)
    diferencia: 816 - 642.42, // Déficit: 173.58 kWh
    cobertura: (642.42 / 816) * 100, // 78.7%
  },
  diciembre: {
    mes: "Diciembre 2026 (parcial)",
    diasMedidos: 9, // 1 al 9 de Diciembre
    kWhTotal: 188.89,
    kWhDiario: 20.99,
    consumoMes: 282, // Estimado: 948 kWh/mes ÷ 31 días × 9 días ≈ 275 (usando promedio 2025)
    diferencia: 282 - 188.89, // Déficit: 93.11 kWh
    cobertura: (188.89 / 282) * 100, // 67.0%
  },
} as const;

// Total acumulado de los 3 períodos
export const GENERATION_TOTAL = {
  kWhTotal: 401.11 + 642.42 + 188.89, // 1232.42 kWh
  diasTotales: 19 + 30 + 9, // 58 días
  co2Evitado: (401.11 + 642.42 + 188.89) * CO2_FACTOR, // ~136.8 kg CO2
  ahorroCOP: (401.11 + 642.42 + 188.89) * ENERGY_TARIFF_COP, // ~$1,232,420 COP
  co2AnualEstimado: 642.42 * 12, // Si noviembre fuera representativo: ~7,709 kg/año
  ahorroAnualCOP: 642.42 * 12 * ENERGY_TARIFF_COP, // ~$7,709,040 COP/año
} as const;

// CO2 evitado por mes (kg CO2)
export const CO2_MENSUAL = {
  julio: 401.11 * CO2_FACTOR,        // 44.5 kg
  noviembre: 642.42 * CO2_FACTOR,     // 71.3 kg
  diciembre: 188.89 * CO2_FACTOR,     // 21.0 kg
} as const;

// Ahorro económico por mes (COP)
export const AHORRO_MENSUAL = {
  julio: 401.11 * ENERGY_TARIFF_COP,      // $401,110
  noviembre: 642.42 * ENERGY_TARIFF_COP,   // $642,420
  diciembre: 188.89 * ENERGY_TARIFF_COP,   // $188,890
} as const;

// Escenarios ambientales
export const ENVIRONMENTAL_SCENARIOS = {
  current: {
    name: "Sistema Actual (7.32 kWp)",
    kwp: 7.32,
    co2Anual: 7709, // kg CO2/año (basado en Noviembre × 12)
    treesEquivalent: 367,
    ahorroCOP: 7709040,
    coberturaAnual: 78.7,
  },
  expanded50: {
    name: "Expansión 50% (11 kWp)",
    kwp: 10.98,
    co2Anual: 11564,
    treesEquivalent: 551,
    ahorroCOP: 11563560,
    coberturaAnual: 100,
  },
  expanded100: {
    name: "Expansión 100% (15 kWp)",
    kwp: 14.64,
    co2Anual: 15418,
    treesEquivalent: 734,
    ahorroCOP: 15418080,
    coberturaAnual: 100,
  },
  fullRoof: {
    name: "Cubierta completa (~30 kWp)",
    kwp: 30,
    co2Anual: 31590,
    treesEquivalent: 1504,
    ahorroCOP: 31590000,
    coberturaAnual: 100,
  },
} as const;

// Riesgos del sistema (explicados más a fondo)
export const RISKS = [
  {
    id: 1,
    category: "Técnico",
    risk: "Discrepancia en protecciones DC",
    description: "El plano INTILED indica protecciones DC de 32A/300VDC/6kA por string, mientras que la certificación RETIE registra 25A/550VDC/6kA. Esta discrepancia debe resolverse porque un breaker subdimensionado podría dispararse en condiciones de alta irradiancia, mientras que uno sobredimensionado podría no proteger adecuadamente los paneles ante una falla.",
    impact: "Si el breaker es de 32A y la corriente de cortocircuito (Isc) del string es 16.05A, el margen es del 100%. Si es de 25A, el margen es del 56%. Ambos son técnicamente válidos, pero la discrepancia documental debe aclararse con INTILED.",
    severity: "Alto" as const,
    probability: "Media" as const,
    mitigation: "Solicitar a INTILED BIC SAS la aclaración formal de la especificación final instalada. Realizar inspección visual del breaker para confirmar el amperaje real. Documentar el hallazgo en el acta de verificación técnica.",
  },
  {
    id: 2,
    category: "Técnico",
    risk: "Calibre de cable AC diferente al plano",
    description: "El plano unifilar especifica cable AC AWG #8 (≈8.37 mm²) para fase y neutro, mientras que el inventario inicial registró AWG #6 (≈13.3 mm²). El calibre del cable afecta directamente la capacidad de conducción de corriente y las caídas de tensión.",
    impact: "Si el cable instalado es AWG #8, la caída de tensión será mayor que con AWG #6, pero sigue siendo adecuada para la corriente máxima de salida del inversor (27.2A). El AWG #8 soporta hasta 40A en conduit, por lo que técnicamente es suficiente.",
    severity: "Medio" as const,
    probability: "Media" as const,
    mitigation: "Verificar el calibre real del cable instalado mediante inspección visual del conductor en el tablero AC. Calcular la caída de tensión real con la longitud instalada y comparar con el límite del 3% recomendado por RETIE.",
  },
  {
    id: 3,
    category: "Operativo",
    risk: "Sin acta de pruebas y comisionamiento",
    description: "No se cuenta con el acta formal de pruebas y comisionamiento del sistema fotovoltaico. Este documento es esencial para validar que el sistema fue probado correctamente antes de su puesta en operación, incluyendo pruebas de aislamiento, continuidad, polaridad y funcionamiento del inversor.",
    impact: "Sin el acta de comisionamiento, no hay evidencia documental de que el sistema cumple con los parámetros de diseño. Esto puede generar problemas con garantías del fabricante y certificaciones RETIE.",
    severity: "Alto" as const,
    probability: "Media" as const,
    mitigation: "Solicitar formalmente a INTILED BIC SAS el acta de comisionamiento. Si no existe, coordinar una visita técnica para realizar las pruebas de comisionamiento retrospectivas y generar la documentación correspondiente.",
  },
  {
    id: 4,
    category: "Ambiental",
    risk: "Sombreamiento por HOTEL V1501",
    description: "Se identificó el HOTEL V1501 como obstáculo cercano que puede proyectar sombras sobre el arreglo fotovoltaico durante ciertas horas del día, especialmente en la mañana y tarde cuando el sol está bajo. Las sombras parciales reducen la generación y pueden causar desequilibrios entre strings.",
    impact: "Las sombras parciales pueden reducir la generación entre 5-15% dependiendo de la duración e intensidad. Adicionalmente, los paneles bifaciales pueden aprovechar la luz difusa reflejada, mitigando parcialmente este efecto.",
    severity: "Medio" as const,
    probability: "Alta" as const,
    mitigation: "Realizar un estudio de sombreamiento con herramienta SunEye o similar para cuantificar el impacto real. Evaluar la instalación de optimizadores de potencia (Tigo/SolarEdge) en los paneles más afectados para minimizar pérdidas por sombra.",
  },
  {
    id: 5,
    category: "Ambiental",
    risk: "Altitud elevada y mayor irradiancia UV",
    description: "El sistema está instalado a 2,527 m.s.n.m. en Pasto, Nariño. A esta altitud, la atmósfera es más delgada y filtra menos radiación UV, lo que aumenta la irradiancia solar entre 15-20% respecto al nivel del mar. Esto beneficia la generación pero acelera la degradación de los paneles.",
    impact: "La degradación por UV (LID + UV) puede ser 20-30% mayor que a nivel del mar. Sin embargo, la menor temperatura ambiente (12-14°C promedio) compensa parcialmente este efecto, ya que los paneles rinden mejor a baja temperatura.",
    severity: "Medio" as const,
    probability: "Alta" as const,
    mitigation: "Monitorear la curva de degradación anual comparando la generación real con la esperada. Considerar limpieza más frecuente de paneles (la altitud también implica mayor polvo volcánico). Programar inspecciones termográficas anuales para detectar puntos calientes.",
  },
  {
    id: 6,
    category: "Operativo",
    risk: "Baja cobertura del consumo total",
    description: "El sistema actual de 7.32 kWp cubre aproximadamente el 69-79% del consumo mensual del edificio SEPAL según los datos medidos. El déficit mensual oscila entre 94 y 176 kWh, lo que significa que una parte significativa de la energía sigue siendo importada de la red.",
    impact: "Con una cobertura promedio del 75%, el sistema reduce la factura eléctrica pero no elimina la dependencia de la red. El ahorro anual estimado es de ~$7.7M COP, pero el déficit anual es de ~3,000 kWh que se deben comprar al OR.",
    severity: "Alto" as const,
    probability: "Alta" as const,
    mitigation: "Evaluar la expansión del sistema a 15 kWp (duplicar capacidad) para alcanzar cobertura del 100%. Realizar análisis de retorno de inversión (ROI) considerando los incentivos de la Ley 1715 de 2014 para energía solar en Colombia.",
  },
  {
    id: 7,
    category: "Técnico",
    risk: "Corriente Isc al límite del MPPT",
    description: "La corriente de cortocircuito (Isc) del panel Viesolar 610W es 16.05A, mientras que el límite máximo del MPPT del inversor Growatt MIN 6000TL-X2 es 16A por MPPT. El margen es menor al 0.5%, lo que significa que a bajas temperaturas (como en Pasto) la corriente podría exceder el límite.",
    impact: "A -10°C (posible en madrugadas de Pasto), la corriente Isc aumenta ~4% (coef. temp. +0.04%/°C desde 25°C), llegando a ~16.7A. Esto superaría el límite del MPPT (16A), causando que el inversor limite la corriente y reduzca la generación. No es un riesgo de daño, sino de pérdida de producción.",
    severity: "Alto" as const,
    probability: "Baja" as const,
    mitigation: "Monitorear la corriente DC en madrugadas frías y días despejados. Si se confirma la limitación, considerar reconfigurar el arreglo a 3 strings de 4 paneles (en lugar de 2×6) para reducir la corriente por MPPT, manteniendo el voltaje dentro del rango operativo.",
  },
  {
    id: 8,
    category: "Financiero",
    risk: "Retorno de inversión extendido",
    description: "Con un ahorro anual estimado de ~$7.7M COP y un costo de instalación típico de $25-30M COP para un sistema de 7.32 kWp, el periodo de retorno simple es de 3.5-4 años. Sin embargo, si se considera la degradación anual del 0.5% y los costos de mantenimiento, el retorno efectivo puede extenderse a 5-6 años.",
    impact: "El ROI es favorable pero sensible a: (1) aumentos en la tarifa eléctrica, (2) degradación del sistema, (3) costos de mantenimiento no previstos. La inflación de tarifas eléctricas en Colombia ha sido del 8-12% anual, lo que acelera el retorno.",
    severity: "Medio" as const,
    probability: "Alta" as const,
    mitigation: "Aprovechar los beneficios tributarios de la Ley 1715 de 2014 (deducción del 50% del valor del investimento en renta). Monitorear la generación mensual para detectar degradación prematura. Programar mantenimiento preventivo anual (~$500,000 COP).",
  },
] as const;

const severityColors: Record<string, string> = {
  Alto: '#ef4444',
  Medio: '#f59e0b',
  Bajo: '#22c55e',
};

const probabilityColors: Record<string, string> = {
  Alta: '#ef4444',
  Media: '#f59e0b',
  Baja: '#22c55e',
};

const riskMatrixData = RISKS.map(r => ({
  x: r.probability === 'Baja' ? 1 : r.probability === 'Media' ? 2 : 3,
  y: r.severity === 'Bajo' ? 1 : r.severity === 'Medio' ? 2 : 3,
  z: 10,
  name: r.risk,
  category: r.category,
}));

export { severityColors, probabilityColors, riskMatrixData };
