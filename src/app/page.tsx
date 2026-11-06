'use client'

import { useState } from 'react'
import {
  SYSTEM, INVERTER, PANELS, STRINGS, CONSUMPTION, MONTHS, MONTHS_FULL,
  HOURLY_PROFILE, MONTHLY_GENERATION, CO2_FACTOR, ENERGY_TARIFF,
  ENVIRONMENTAL_SCENARIOS, RISKS,
} from '@/lib/constants'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ComposedChart, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ZAxis,
} from 'recharts'
import {
  Sun, Zap, Battery, TrendingUp, TreePine, DollarSign,
  Thermometer, AlertTriangle, Shield, Building2, MapPin,
  Activity, Clock, ArrowUpRight, ArrowDownRight, Gauge,
  CloudSun, Leaf, Wrench, ChevronRight, Info,
} from 'lucide-react'

// Computed metrics
const avgDailyConsumption = CONSUMPTION.avgMonthly.reduce((a, b) => a + b, 0) / 12 / 30
const avgMonthlyConsumption = CONSUMPTION.avgMonthly.reduce((a, b) => a + b, 0) / 12
const avgAnnualConsumption = avgMonthlyConsumption * 12
const avgDailyGeneration = MONTHLY_GENERATION.reduce((a, b) => a + b, 0) / 12
const selfSufficiencyDaily = (avgDailyGeneration / avgDailyConsumption) * 100
const annualGeneration = MONTHLY_GENERATION.reduce((a, b) => a + b + a, 0) / 2 * 365 // rough annual
const annualCO2Avoided = (avgDailyGeneration * 365 * CO2_FACTOR) / 1000 // toneladas
const annualSavings = avgDailyGeneration * 365 * ENERGY_TARIFF // COP
const peakPower = 6074.8 // W from data
const maxEfficiency = (peakPower / (PANELS.totalKwp * 1000)) * 100

// Monthly generation data for charts
const monthlyGenData = MONTHS.map((m, i) => ({
  month: m,
  generacion: Math.round(MONTHLY_GENERATION[i] * 30),
  consumo: CONSUMPTION.avgMonthly[i],
  deficit: Math.max(0, CONSUMPTION.avgMonthly[i] - Math.round(MONTHLY_GENERATION[i] * 30)),
  cobertura: Math.round((MONTHLY_GENERATION[i] * 30 / CONSUMPTION.avgMonthly[i]) * 1000) / 10,
}))

// Self-sufficiency by month
const selfSuffData = MONTHS.map((m, i) => ({
  month: m,
  cobertura: Math.round((MONTHLY_GENERATION[i] * 30 / CONSUMPTION.avgMonthly[i]) * 1000) / 10,
  generacion: Math.round(MONTHLY_GENERATION[i] * 10) / 10,
  consumo: Math.round(avgDailyConsumption * 10) / 10,
}))

// Hourly profile for chart
const hourlyData = HOURLY_PROFILE.map(h => ({
  hora: `${h.hour}:00`,
  pac: h.avgPac,
  ppv: h.avgPpv,
  maxPac: h.maxPac,
  demanda: avgDailyConsumption / 24 * 1000, // W (flat demand approximation)
}))

// Environmental scenario data
const scenarioData = Object.values(ENVIRONMENTAL_SCENARIOS).map(s => ({
  name: s.name,
  co2: s.co2AvoidedAnnual,
  trees: s.treesEquivalent,
  coverage: s.coveragePercent,
  kwp: s.kwp,
}))

// Risk severity color mapping
const severityColors: Record<string, string> = {
  Alto: '#ef4444',
  Medio: '#f59e0b',
  Bajo: '#22c55e',
}

const probabilityColors: Record<string, string> = {
  Alta: '#ef4444',
  Media: '#f59e0b',
  Baja: '#22c55e',
}

// Risk matrix data for scatter
const riskMatrixData = RISKS.map(r => ({
  x: r.probability === 'Baja' ? 1 : r.probability === 'Media' ? 2 : 3,
  y: r.severity === 'Bajo' ? 1 : r.severity === 'Medio' ? 2 : 3,
  z: 10,
  name: r.risk,
  category: r.category,
}))

// CO2 cumulative over months
const co2Cumulative = MONTHS.map((m, i) => {
  const monthlyGen = MONTHLY_GENERATION[i] * 30 // kWh
  const monthlyCO2 = monthlyGen * CO2_FACTOR // kg
  return {
    month: m,
    co2: Math.round(monthlyCO2 * 100) / 100,
    generacion: Math.round(monthlyGen),
  }
})

const totalAnnualCO2 = co2Cumulative.reduce((a, b) => a + b.co2, 0)

const COLORS = ['#f97316', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6']

export default function Home() {
  const [activeTab, setActiveTab] = useState('indicadores')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-200">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
                  {SYSTEM.name}
                </h1>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {SYSTEM.location}
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Activity className="w-3 h-3 mr-1" /> Operativo
              </Badge>
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                <Zap className="w-3 h-3 mr-1" /> {PANELS.totalKwp} kWp
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 h-11 bg-slate-100 p-1 rounded-xl">
            <TabsTrigger value="indicadores" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm font-medium">
              <Gauge className="w-4 h-4 mr-1.5" />
              Indicadores y Demanda
            </TabsTrigger>
            <TabsTrigger value="ambiental" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm font-medium">
              <Leaf className="w-4 h-4 mr-1.5" />
              Análisis Ambiental y Riesgos
            </TabsTrigger>
          </TabsList>

          {/* ===================== TAB 1: INDICADORES Y DEMANDA ===================== */}
          <TabsContent value="indicadores" className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              <Card className="border-l-4 border-l-orange-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Sun className="w-4 h-4 text-orange-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Generación Diaria</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{avgDailyGeneration.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">kWh/día</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-red-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-red-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Pico Máximo</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{(peakPower / 1000).toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">kW</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Demanda Diaria</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{avgDailyConsumption.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">kWh/día</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Autosuficiencia</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{selfSufficiencyDaily.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">% diario</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TreePine className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">CO₂ Evitado</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{(annualCO2Avoided * 1000).toFixed(0)}</p>
                  <p className="text-[10px] text-slate-400">kg CO₂/año</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-400 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Ahorro Anual</span>
                  </div>
                  <p className="text-lg sm:text-2xl font-bold text-slate-800">{(annualSavings / 1000).toFixed(0)}</p>
                  <p className="text-[10px] text-slate-400">k COP/año</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Generation vs Consumption Monthly */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">Generación vs Consumo Mensual</CardTitle>
                  <CardDescription>Comparación mensual de energía generada y consumida (kWh)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-72 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={monthlyGenData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{ fontSize: 12, borderRadius: 8 }}
                          formatter={(value: number, name: string) => [
                            `${value} kWh`,
                            name === 'generacion' ? 'Generación FV' : name === 'consumo' ? 'Consumo Edificio' : 'Déficit',
                          ]}
                        />
                        <Legend
                          formatter={(value) => value === 'generacion' ? 'Generación FV' : value === 'consumo' ? 'Consumo' : 'Déficit'}
                          iconSize={10}
                          wrapperStyle={{ fontSize: 11 }}
                        />
                        <Bar dataKey="generacion" fill="#f97316" radius={[4, 4, 0, 0]} barSize={16} />
                        <Bar dataKey="deficit" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={16} />
                        <Line type="monotone" dataKey="consumo" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Hourly Generation Profile */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">Perfil Horario de Generación</CardTitle>
                  <CardDescription>Potencia promedio y máxima por hora (W) vs demanda estimada</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-72 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={hourlyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="hora" tick={{ fontSize: 10 }} interval={2} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{ fontSize: 12, borderRadius: 8 }}
                          formatter={(value: number, name: string) => [
                            `${value.toFixed(0)} W`,
                            name === 'pac' ? 'Pac Promedio' : name === 'maxPac' ? 'Pac Máximo' : 'Demanda Estimada',
                          ]}
                        />
                        <Legend
                          formatter={(value) => value === 'pac' ? 'Pac Promedio' : value === 'maxPac' ? 'Pac Máximo' : 'Demanda'}
                          iconSize={10}
                          wrapperStyle={{ fontSize: 11 }}
                        />
                        <defs>
                          <linearGradient id="colorPac" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="pac" stroke="#f97316" fill="url(#colorPac)" strokeWidth={2} />
                        <Line type="monotone" dataKey="maxPac" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                        <Line type="monotone" dataKey="demanda" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="8 4" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Second Row Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Self-sufficiency by Month */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm sm:text-base">Cobertura por Mes</CardTitle>
                  <CardDescription>% del consumo cubierto por generación FV</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selfSuffData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 11 }} unit="%" />
                        <Tooltip
                          contentStyle={{ fontSize: 12, borderRadius: 8 }}
                          formatter={(value: number) => [`${value}%`, 'Cobertura']}
                        />
                        <Bar dataKey="cobertura" radius={[4, 4, 0, 0]} barSize={20}>
                          {selfSuffData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.cobertura > 5 ? '#22c55e' : entry.cobertura > 3 ? '#f59e0b' : '#ef4444'}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* System Specifications Radar */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm sm:text-base">Evaluación del Sistema</CardTitle>
                  <CardDescription>Radar de indicadores clave (normalizado 0-100)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={[
                        { metric: 'Potencia', value: 85 },
                        { metric: 'Eficiencia', value: Math.round(maxEfficiency) },
                        { metric: 'Cobertura', value: Math.round(selfSufficiencyDaily * 10) },
                        { metric: 'DC/AC Ratio', value: Math.round(STRINGS.dcAcRatio * 100 / 1.3) },
                        { metric: 'Conf. Strings', value: 90 },
                        { metric: 'Monitoreo', value: 95 },
                      ]} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                        <Radar name="Sistema" dataKey="value" stroke="#f97316" fill="#f97316" fillOpacity={0.3} strokeWidth={2} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Consumption Comparison Years */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm sm:text-base">Consumo por Año</CardTitle>
                  <CardDescription>Comparación consumo mensual 2024-2026 (kWh)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={MONTHS.map((m, i) => ({
                          month: m,
                          '2024': CONSUMPTION[2024][i],
                          '2025': CONSUMPTION[2025][i],
                          '2026': CONSUMPTION[2026][i] > 0 ? CONSUMPTION[2026][i] : undefined,
                        }))}
                        margin={{ top: 5, right: 5, bottom: 5, left: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                        <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                        <Line type="monotone" dataKey="2024" stroke="#94a3b8" strokeWidth={2} dot={{ r: 2 }} />
                        <Line type="monotone" dataKey="2025" stroke="#f97316" strokeWidth={2} dot={{ r: 2 }} />
                        <Line type="monotone" dataKey="2026" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="4 4" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Technical Summary */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-slate-500" />
                  Resumen Técnico del Sistema
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <Sun className="w-4 h-4 text-orange-500" /> Paneles FV
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Fabricante:</span> {PANELS.brand}</p>
                      <p><span className="font-medium">Modelo:</span> {PANELS.model}</p>
                      <p><span className="font-medium">Cantidad:</span> {PANELS.count} paneles ({PANELS.totalKwp} kWp)</p>
                      <p><span className="font-medium">Tipo:</span> {PANELS.cellType}</p>
                      <p><span className="font-medium">Eficiencia:</span> {PANELS.efficiency}%</p>
                      <p><span className="font-medium">Voc/Vmp:</span> {PANELS.voc}V / {PANELS.vmp}V</p>
                      <p><span className="font-medium">Isc/Imp:</span> {PANELS.isc}A / {PANELS.imp}A</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <Zap className="w-4 h-4 text-red-500" /> Inversor
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Fabricante:</span> {INVERTER.brand}</p>
                      <p><span className="font-medium">Modelo:</span> {INVERTER.model}</p>
                      <p><span className="font-medium">Potencia AC:</span> {INVERTER.pacNominal/1000} kW</p>
                      <p><span className="font-medium">Max PV:</span> {INVERTER.ppvMax/1000} kW</p>
                      <p><span className="font-medium">MPPT:</span> {INVERTER.mpptCount}</p>
                      <p><span className="font-medium">VDC Nominal:</span> {INVERTER.vdcNominal}V</p>
                      <p><span className="font-medium">Serial:</span> {INVERTER.serial}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <Activity className="w-4 h-4 text-green-500" /> Configuración
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Strings:</span> {STRINGS.count} paralelo × {STRINGS.modulesPerString} serie</p>
                      <p><span className="font-medium">DC/AC Ratio:</span> {STRINGS.dcAcRatio.toFixed(2)} (22%)</p>
                      <p><span className="font-medium">Vmax/string:</span> {STRINGS.vMaxPerString}V</p>
                      <p><span className="font-medium">Estructura:</span> {STRINGS.structure.length}m × {STRINGS.structure.width}m</p>
                      <p><span className="font-medium">Cable DC:</span> {STRINGS.cableCaliber}</p>
                      <p><span className="font-medium">Altitud:</span> {SYSTEM.altitude} m.s.n.m.</p>
                      <p><span className="font-medium">Ubicación:</span> {SYSTEM.coordinates.lat}°, {SYSTEM.coordinates.lon}°</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <CloudSun className="w-4 h-4 text-blue-500" /> SCADA/Monitoreo
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Plataforma:</span> {INVERTER.monitoringPlatform}</p>
                      <p><span className="font-medium">Datalogger:</span> {INVERTER.datalogger}</p>
                      <p><span className="font-medium">App:</span> {INVERTER.mobileApp}</p>
                      <p><span className="font-medium">Frecuencia:</span> 5 min</p>
                      <p><span className="font-medium">Protocolos:</span> RS485, Wi-Fi</p>
                      <p><span className="font-medium">Retención:</span> Hasta 25 años</p>
                      <a
                        href="http://server.growatt.com/login/toSharePlant/079659030ED9BD7F39C63923CCC3AC4931A277FF0A0C723A8CFA8F417E2C8FEC1897391103B785CBEEE7731C2BE67020"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1 mt-1"
                      >
                        Ver en Growatt <ChevronRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ===================== TAB 2: ANÁLISIS AMBIENTAL Y RIESGOS ===================== */}
          <TabsContent value="ambiental" className="space-y-6">
            {/* Environmental Impact KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <Card className="border-l-4 border-l-green-500 shadow-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-4 h-4 text-green-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">CO₂ Evitado/Año</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-800">{totalAnnualCO2.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">kg CO₂</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-500 shadow-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TreePine className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Árboles Equiv.</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-800">{Math.round(totalAnnualCO2 / 21)}</p>
                  <p className="text-[10px] text-slate-400">árboles/año</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500 shadow-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-orange-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Ahorro Económico</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-800">{(annualSavings / 1000000).toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">M COP/año</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-teal-500 shadow-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-4 h-4 text-teal-500" />
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">Equiv. Hogares</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-800">{(avgDailyGeneration * 365 / 200).toFixed(1)}</p>
                  <p className="text-[10px] text-slate-400">hogares/año</p>
                </CardContent>
              </Card>
            </div>

            {/* Environmental Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* CO2 Avoided by Month */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">CO₂ Evitado por Mes</CardTitle>
                  <CardDescription>Reducción de emisiones de CO₂ por generación solar (kg)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-72 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={co2Cumulative} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{ fontSize: 12, borderRadius: 8 }}
                          formatter={(value: number, name: string) => [
                            `${value} ${name === 'co2' ? 'kg CO₂' : 'kWh'}`,
                            name === 'co2' ? 'CO₂ Evitado' : 'Generación',
                          ]}
                        />
                        <Legend
                          formatter={(value) => value === 'co2' ? 'CO₂ Evitado' : 'Generación'}
                          iconSize={10}
                          wrapperStyle={{ fontSize: 11 }}
                        />
                        <Bar dataKey="co2" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={24} />
                        <Line type="monotone" dataKey="generacion" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Expansion Scenarios */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">Escenarios de Expansión</CardTitle>
                  <CardDescription>Impacto CO₂ y cobertura según diferentes escenarios de capacidad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-72 sm:h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={scenarioData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-15} textAnchor="end" height={50} />
                        <YAxis yAxisId="left" tick={{ fontSize: 11 }} label={{ value: 'kg CO₂', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} label={{ value: '% Cobertura', angle: 90, position: 'insideRight', style: { fontSize: 10 } }} />
                        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                        <Legend iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                        <Bar yAxisId="left" dataKey="co2" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={20} name="CO₂ Evitado (kg)" />
                        <Line yAxisId="right" type="monotone" dataKey="coverage" stroke="#f97316" strokeWidth={2} dot={{ r: 4 }} name="Cobertura (%)" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scenario Details and Risk Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Scenario Comparison Cards */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">Comparación de Escenarios Ambientales</CardTitle>
                  <CardDescription>Impacto potencial de diferentes configuraciones del sistema FV</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.values(ENVIRONMENTAL_SCENARIOS).map((scenario, i) => (
                      <div key={i} className={`p-3 rounded-lg border ${i === 0 ? 'bg-orange-50 border-orange-200' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant={i === 0 ? 'default' : 'outline'} className={i === 0 ? 'bg-orange-500' : ''}>
                              {scenario.name}
                            </Badge>
                            <span className="text-sm font-medium text-slate-700">{scenario.kwp} kWp</span>
                          </div>
                          <span className="text-sm font-bold text-green-600">{scenario.coveragePercent}% cobertura</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <p className="text-slate-500">CO₂ evitado</p>
                            <p className="font-semibold text-slate-700">{scenario.co2AvoidedAnnual} kg/año</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Árboles equiv.</p>
                            <p className="font-semibold text-slate-700">{scenario.treesEquivalent}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Ahorro COP</p>
                            <p className="font-semibold text-slate-700">{(scenario.kwp / PANELS.totalKwp * annualSavings / 1000).toFixed(0)} k/año</p>
                          </div>
                        </div>
                        <Progress value={Math.min(scenario.coveragePercent, 100)} className="h-1.5 mt-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Risk Assessment Matrix */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">Matriz de Riesgos</CardTitle>
                  <CardDescription>Severidad vs Probabilidad de riesgos identificados</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 sm:h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis
                          type="number"
                          dataKey="x"
                          name="Probabilidad"
                          domain={[0.5, 3.5]}
                          ticks={[1, 2, 3]}
                          tickFormatter={(v) => v === 1 ? 'Baja' : v === 2 ? 'Media' : 'Alta'}
                          tick={{ fontSize: 10 }}
                          label={{ value: 'Probabilidad', position: 'insideBottom', offset: -10, style: { fontSize: 10 } }}
                        />
                        <YAxis
                          type="number"
                          dataKey="y"
                          name="Severidad"
                          domain={[0.5, 3.5]}
                          ticks={[1, 2, 3]}
                          tickFormatter={(v) => v === 1 ? 'Bajo' : v === 2 ? 'Medio' : 'Alto'}
                          tick={{ fontSize: 10 }}
                          label={{ value: 'Severidad', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }}
                        />
                        <ZAxis type="number" dataKey="z" range={[80, 300]} />
                        <Tooltip
                          contentStyle={{ fontSize: 11, borderRadius: 8 }}
                          formatter={(value: number, name: string, props: any) => {
                            if (name === 'x') return [props.payload.name, 'Riesgo']
                            return [value, name]
                          }}
                          labelFormatter={() => ''}
                        />
                        <Scatter data={riskMatrixData} fill="#f97316">
                          {riskMatrixData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                entry.x >= 2 && entry.y >= 2 ? '#ef4444' :
                                entry.x >= 2 || entry.y >= 2 ? '#f59e0b' :
                                '#22c55e'
                              }
                              fillOpacity={0.7}
                            />
                          ))}
                        </Scatter>
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Risk Detail Table */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-slate-500" />
                  Registro de Riesgos Identificados
                </CardTitle>
                <CardDescription>Riesgos técnicos, operativos, ambientales y financieros del sistema FV</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="min-w-[700px]">
                    <div className="grid grid-cols-[2rem_5rem_1fr_2.5rem_2.5rem_1fr] gap-2 text-xs font-semibold text-slate-600 pb-2 border-b border-slate-200">
                      <span>#</span>
                      <span>Categoría</span>
                      <span>Riesgo</span>
                      <span>Sev.</span>
                      <span>Prob.</span>
                      <span>Mitigación</span>
                    </div>
                    <div className="space-y-0">
                      {RISKS.map((risk) => (
                        <div key={risk.id} className="grid grid-cols-[2rem_5rem_1fr_2.5rem_2.5rem_1fr] gap-2 text-xs py-2 border-b border-slate-100 items-start hover:bg-slate-50 transition-colors">
                          <span className="text-slate-400">{risk.id}</span>
                          <span>
                            <Badge variant="outline" className="text-[9px] px-1 py-0">
                              {risk.category}
                            </Badge>
                          </span>
                          <div>
                            <p className="font-medium text-slate-700">{risk.risk}</p>
                            <p className="text-slate-500 mt-0.5">{risk.description}</p>
                          </div>
                          <span>
                            <Badge
                              variant="outline"
                              className="text-[9px] px-1.5 py-0"
                              style={{ borderColor: severityColors[risk.severity], color: severityColors[risk.severity] }}
                            >
                              {risk.severity}
                            </Badge>
                          </span>
                          <span>
                            <Badge
                              variant="outline"
                              className="text-[9px] px-1.5 py-0"
                              style={{ borderColor: probabilityColors[risk.probability], color: probabilityColors[risk.probability] }}
                            >
                              {risk.probability}
                            </Badge>
                          </span>
                          <p className="text-slate-600">{risk.mitigation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Environmental Context */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <CloudSun className="w-5 h-5 text-slate-500" />
                  Contexto Ambiental del Sitio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2 p-3 rounded-lg bg-slate-50">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-blue-500" /> Ubicación
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Ciudad:</span> Pasto, Nariño</p>
                      <p><span className="font-medium">Lat/Lon:</span> {SYSTEM.coordinates.lat}°, {SYSTEM.coordinates.lon}°</p>
                      <p><span className="font-medium">Altitud:</span> {SYSTEM.altitude} m.s.n.m.</p>
                      <p><span className="font-medium">Zona climática:</span> Ecuatorial de alta montaña</p>
                      <p><span className="font-medium">Irradiancia est.</span> ~4.5-5.5 kWh/m²/día</p>
                    </div>
                  </div>
                  <div className="space-y-2 p-3 rounded-lg bg-slate-50">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-red-500" /> Condiciones
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Temp. promedio:</span> 12-14°C</p>
                      <p><span className="font-medium">Temp. rango:</span> 6-22°C</p>
                      <p><span className="font-medium">Humedad rel.:</span> 70-85%</p>
                      <p><span className="font-medium">Precipitación:</span> 800-1000 mm/año</p>
                      <p><span className="font-medium">Viento prom.:</span> &lt; 3 m/s</p>
                    </div>
                  </div>
                  <div className="space-y-2 p-3 rounded-lg bg-slate-50">
                    <h4 className="font-semibold text-sm text-slate-700 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-amber-500" /> Consideraciones
                    </h4>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p><span className="font-medium">Altitud alta:</span> Mayor irradiancia UV (+15-20%)</p>
                      <p><span className="font-medium">Nubosidad:</span> Frecuente por la tarde</p>
                      <p><span className="font-medium">Degradación UV:</span> Acelerada vs. nivel del mar</p>
                      <p><span className="font-medium">Bifacial gain:</span> Potencial alto por albedo cubierta metálica</p>
                      <p><span className="font-medium">Temp. operación:</span> Favorable (menor pérdida por calor)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>Sistema FV Piloto SEPAL S.A. E.S.P. — Producto 2: Obtención de Indicadores, Demanda y Análisis de Escenarios</p>
            <p>Growatt MIN 6000TL-X2 | {PANELS.totalKwp} kWp | {INVERTER.monitoringPlatform}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
