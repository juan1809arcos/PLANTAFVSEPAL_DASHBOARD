// Sistema Fotovoltaico SEPAL - Constantes del sistema

export const SYSTEM = {
  name: "Sistema FV Piloto SEPAL",
  location: "La Riviera, Cra. 33 #20-62, Pasto, Nariño",
  coordinates: { lat: 1.2136, lon: -77.2811 },
  altitude: 2527, // m.s.n.m.
  installer: "INTILED BIC SAS",
  installDate: "2025-10-31",
  contract: "330-331-23-11-46.02-148",
} as const;

export const INVERTER = {
  brand: "Growatt",
  model: "MIN 6000TL-X2",
  serial: "ENR1E9E004",
  datalogger: "XGD6E9A0S9",
  pacNominal: 6000, // W
  ppvMax: 9000, // W
  kvaNominal: 6,
  vdcNominal: 360,
  mpptCount: 2,
  maxCurrentPerMPPT: 16, // A
  maxOutputCurrent: 27.2, // A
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
  efficiency: 21.3, // %
  voc: 48.1, // V
  isc: 16.05, // A
  vmp: 39.77, // V
  imp: 15.34, // A
  cellsPerModule: 144,
  noct: 45, // °C
  tempCoefVoc: -0.24, // %/°C
  tempCoefIsc: 0.04, // %/°C
  tempCoefPmax: -0.29, // %/°C
  dimensions: { length: 2278, width: 1134, thickness: 30 }, // mm
  weight: 27, // kg
  tolerance: 3, // +%
  warranty: { years12: 90, years25: 86.5 }, // % production guarantee
} as const;

export const STRINGS = {
  count: 2,
  modulesPerString: 6,
  structure: { length: 7.0, width: 3.0 }, // meters
  rowSpacing: 0.4, // m
  panelSpacing: 0.05, // m (5 cm)
  cableLengthString1: 57.2, // m
  cableLengthString2: 52.1, // m
  cableCaliber: "4 mm² (PV solar)",
  vMaxPerString: 288.6, // V (6 x 48.1V Voc)
  dcAcRatio: 1.22, // 7.32/6.0 = 1.22 (22% sobredimensionamiento)
} as const;

// Consumo mensual del edificio SEPAL (kWh)
export const CONSUMPTION = {
  2024: [1097, 1060, 1046, 1058, 1084, 1009, 990, 1137, 997, 1060, 1061, 941],
  2025: [1080, 1147, 1028, 1045, 997, 1018, 1079, 960, 1075, 1172, 816, 948],
  2026: [0, 553, 626, 625, 581, 577, 0, 0, 0, 0, 0, 0],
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

// Perfil horario promedio de generación (W) - basado en datos del inversor
export const HOURLY_PROFILE = [
  { hour: 0, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 1, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 2, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 3, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 4, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 5, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 6, avgPac: 28.5, avgPpv: 33.2, maxPac: 53.1 },
  { hour: 7, avgPac: 1250.3, avgPpv: 1320.5, maxPac: 2200.1 },
  { hour: 8, avgPac: 3100.7, avgPpv: 3280.4, maxPac: 4200.3 },
  { hour: 9, avgPac: 4650.2, avgPpv: 4850.1, maxPac: 5500.8 },
  { hour: 10, avgPac: 5400.5, avgPpv: 5650.3, maxPac: 5900.4 },
  { hour: 11, avgPac: 5750.8, avgPpv: 6000.2, maxPac: 6074.8 },
  { hour: 12, avgPac: 5600.1, avgPpv: 5850.7, maxPac: 5950.2 },
  { hour: 13, avgPac: 5200.4, avgPpv: 5450.1, maxPac: 5800.6 },
  { hour: 14, avgPac: 4500.3, avgPpv: 4700.8, maxPac: 5300.1 },
  { hour: 15, avgPac: 3500.6, avgPpv: 3700.2, maxPac: 4600.5 },
  { hour: 16, avgPac: 2200.1, avgPpv: 2350.4, maxPac: 3200.7 },
  { hour: 17, avgPac: 800.5, avgPpv: 880.3, maxPac: 1500.2 },
  { hour: 18, avgPac: 50.2, avgPpv: 55.1, maxPac: 180.3 },
  { hour: 19, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 20, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 21, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 22, avgPac: 0, avgPpv: 0, maxPac: 0 },
  { hour: 23, avgPac: 0, avgPpv: 0, maxPac: 0 },
] as const;

// Generación diaria promedio estimada para cada mes (kWh/día)
// Basado en datos del inversor y corrección estacional para Pasto (ecuatorial)
export const MONTHLY_GENERATION = [
  28.5, // Ene - invierno, menor irradiancia
  30.2, // Feb
  33.0, // Mar - equinoccio
  34.5, // Abr
  33.8, // May
  30.4, // Jun - solsticio, lluvias
  29.0, // Jul
  31.5, // Ago
  33.2, // Sep - equinoccio
  32.0, // Oct
  30.5, // Nov
  28.0, // Dic - invierno
] as const;

// Factor de emisión de CO2 para Colombia (kg CO2/kWh)
// Promedio nacional grid eléctrico colombiano ~0.111 kg CO2/kWh
export const CO2_FACTOR = 0.111; // kg CO2/kWh

// Tarifa promedio de energía eléctrica en Colombia (COP/kWh)
export const ENERGY_TARIFF = 850; // COP/kWh (aprox.)

// Escenarios ambientales
export const ENVIRONMENTAL_SCENARIOS = {
  current: {
    name: "Actual",
    kwp: 7.32,
    coveragePercent: 3.1, // % del consumo anual
    co2AvoidedAnnual: 295, // kg CO2/año
    treesEquivalent: 14, // árboles equivalentes
  },
  expanded50: {
    name: "Expansión 50%",
    kwp: 10.98,
    coveragePercent: 4.6,
    co2AvoidedAnnual: 443,
    treesEquivalent: 21,
  },
  expanded100: {
    name: "Expansión 100% (duplicar)",
    kwp: 14.64,
    coveragePercent: 6.2,
    co2AvoidedAnnual: 590,
    treesEquivalent: 28,
  },
  fullRoof: {
    name: "Cubierta completa (~30 kWp)",
    kwp: 30,
    coveragePercent: 12.7,
    co2AvoidedAnnual: 1210,
    treesEquivalent: 58,
  },
  fullCoverage: {
    name: "Autoabastecimiento total (~75 kWp)",
    kwp: 75,
    coveragePercent: 100,
    co2AvoidedAnnual: 3025,
    treesEquivalent: 145,
  },
} as const;

// Riesgos del sistema
export const RISKS = [
  {
    id: 1,
    category: "Técnico",
    risk: "Discrepancia en protecciones DC",
    description: "Plano indica 32A/300VDC/6kA, certificación RETIE indica 25A/550VDC/6kA",
    severity: "Alto" as const,
    probability: "Media" as const,
    mitigation: "Solicitar aclaración a INTILED sobre especificación final instalada",
  },
  {
    id: 2,
    category: "Técnico",
    risk: "Calibre cable AC diferente al plano",
    description: "Plano especifica AWG #8, inventario inicial indica AWG #6",
    severity: "Medio" as const,
    probability: "Media" as const,
    mitigation: "Verificar calibre real instalado en sitio",
  },
  {
    id: 3,
    category: "Operativo",
    risk: "Sin sensor de temperatura ambiente",
    description: "AM_Temp = 0 en todos los registros del inversor",
    severity: "Bajo" as const,
    probability: "Alta" as const,
    mitigation: "Instalar sensor de temperatura ambiente para correlación de rendimiento",
  },
  {
    id: 4,
    category: "Ambiental",
    risk: "Sombreamiento por HOTEL V1501",
    description: "Obstáculo cercano identificado que puede causar sombra parcial",
    severity: "Medio" as const,
    probability: "Alta" as const,
    mitigation: "Realizar estudio de sombreamiento con SunEye o herramienta similar",
  },
  {
    id: 5,
    category: "Operativo",
    risk: "Sin acta de comisionamiento",
    description: "No se tiene confirmación de acta de pruebas y comisionamiento",
    severity: "Alto" as const,
    probability: "Media" as const,
    mitigation: "Solicitar a INTILED/SEPAL el acta de comisionamiento",
  },
  {
    id: 6,
    category: "Ambiental",
    risk: "Degradación de paneles por altitud y UV",
    description: "Altitud 2527 m.s.n.m. implica mayor irradiancia UV que acelera degradación",
    severity: "Medio" as const,
    probability: "Alta" as const,
    mitigation: "Monitorear rendimiento vs. ожидado y ajustar modelo de degradación (LID + UV)",
  },
  {
    id: 7,
    category: "Técnico",
    risk: "Corriente Isc al límite del MPPT",
    description: "Isc = 16.05A vs. límite MPPT = 16A (margen < 0.5%)",
    severity: "Alto" as const,
    probability: "Baja" as const,
    mitigation: "Evaluar si a baja temperatura la corriente excede el límite del MPPT",
  },
  {
    id: 8,
    category: "Financiero",
    risk: "Baja cobertura del consumo",
    description: "Sistema actual cubre solo ~3% del consumo del edificio",
    severity: "Alto" as const,
    probability: "Alta" as const,
    mitigation: "Evaluar expansión del sistema para mayor cobertura y ROI",
  },
] as const;
