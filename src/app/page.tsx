'use client'

import { useState } from 'react'
import {
  SYSTEM, INVERTER, PANELS, STRINGS, CONSUMPTION, MONTHS, MONTHS_FULL,
  GENERATION_REAL, GENERATION_TOTAL, CO2_FACTOR, ENERGY_TARIFF_COP,
  CO2_MENSUAL, AHORRO_MENSUAL, ENVIRONMENTAL_SCENARIOS,
} from '@/lib/constants'
import dailyData from '@/lib/generation-daily.json'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  BarChart, Bar, LineChart, Line,
  ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import {
  Sun, Zap, TrendingUp, TreePine, DollarSign, Activity, MapPin,
  CloudSun, Leaf, ChevronRight, Gauge,
  CalendarDays, Building2, Info, AlertTriangle,
} from 'lucide-react'

// Convert daily data to chart format
const dailyChartData = Object.entries(dailyData as Record<string, {kwh: number, maxW: number, avgW: number}>)
  .map(([date, info]) => ({
    fecha: date.slice(8), // DD
    mes: date.slice(5, 7), // MM
    fechaCompleta: date,
    kWh: info.kwh,
    maxW: info.maxW,
  }))
  .sort((a, b) => a.fechaCompleta.localeCompare(b.fechaCompleta))

const julyData = dailyChartData.filter(d => d.mes === '07')
const novData = dailyChartData.filter(d => d.mes === '11')
const decData = dailyChartData.filter(d => d.mes === '12')

// Monthly comparison data
const monthlyComparison = [
  {
    mes: 'Julio',
    generacion: GENERATION_REAL.julio.kWhTotal,
    consumo: GENERATION_REAL.julio.consumoMes,
    deficit: GENERATION_REAL.julio.consumoMes - GENERATION_REAL.julio.kWhTotal,
    cobertura: Math.round(GENERATION_REAL.julio.cobertura * 10) / 10,
    dias: GENERATION_REAL.julio.diasMedidos,
  },
  {
    mes: 'Noviembre',
    generacion: GENERATION_REAL.noviembre.kWhTotal,
    consumo: GENERATION_REAL.noviembre.consumoMes,
    deficit: GENERATION_REAL.noviembre.consumoMes - GENERATION_REAL.noviembre.kWhTotal,
    cobertura: Math.round(GENERATION_REAL.noviembre.cobertura * 10) / 10,
    dias: GENERATION_REAL.noviembre.diasMedidos,
  },
  {
    mes: 'Dic. (9 días)',
    generacion: GENERATION_REAL.diciembre.kWhTotal,
    consumo: GENERATION_REAL.diciembre.consumoMes,
    deficit: GENERATION_REAL.diciembre.consumoMes - GENERATION_REAL.diciembre.kWhTotal,
    cobertura: Math.round(GENERATION_REAL.diciembre.cobertura * 10) / 10,
    dias: GENERATION_REAL.diciembre.diasMedidos,
  },
]

// CO2 monthly data
const co2Data = [
  { mes: 'Julio', co2: CO2_MENSUAL.julio, generacion: GENERATION_REAL.julio.kWhTotal },
  { mes: 'Noviembre', co2: CO2_MENSUAL.noviembre, generacion: GENERATION_REAL.noviembre.kWhTotal },
  { mes: 'Dic. (9d)', co2: CO2_MENSUAL.diciembre, generacion: GENERATION_REAL.diciembre.kWhTotal },
]

// Savings monthly data
const savingsData = [
  { mes: 'Julio', ahorro: AHORRO_MENSUAL.julio / 1000 },
  { mes: 'Noviembre', ahorro: AHORRO_MENSUAL.noviembre / 1000 },
  { mes: 'Dic. (9d)', ahorro: AHORRO_MENSUAL.diciembre / 1000 },
]

// Scenario data
const scenarioData = Object.values(ENVIRONMENTAL_SCENARIOS).map(s => ({
  name: s.name.split('(')[0].trim(),
  co2: s.co2Anual,
  trees: s.treesEquivalent,
  cobertura: s.coberturaAnual,
  kwp: s.kwp,
}))

export default function Home() {
  const [activeTab, setActiveTab] = useState('indicadores')

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0d1320]/95 backdrop-blur-md border-b border-slate-800/60 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-900/30">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
                  {SYSTEM.name}
                </h1>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {SYSTEM.location}
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Badge variant="outline" className="bg-green-950/50 text-green-400 border-green-800/50">
                <Activity className="w-3 h-3 mr-1" /> Operativo
              </Badge>
              <Badge variant="outline" className="bg-amber-950/50 text-amber-400 border-amber-800/50">
                <Zap className="w-3 h-3 mr-1" /> {PANELS.totalKwp} kWp
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-11 bg-slate-900/60 border border-slate-800 rounded-xl">
            <TabsTrigger value="indicadores" className="rounded-lg data-[state=active]:bg-amber-600 data-[state=active]:text-white text-sm font-medium text-slate-300">
              <Gauge className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Indicadores</span> Mensuales
            </TabsTrigger>
            <TabsTrigger value="consumo" className="rounded-lg data-[state=active]:bg-amber-600 data-[state=active]:text-white text-sm font-medium text-slate-300">
              <CalendarDays className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Consumo vs</span> Generación
            </TabsTrigger>
            <TabsTrigger value="ambiental" className="rounded-lg data-[state=active]:bg-amber-600 data-[state=active]:text-white text-sm font-medium text-slate-300">
              <Leaf className="w-4 h-4 mr-1.5" />
              <span className="hidden sm:inline">Análisis</span> Ambiental
            </TabsTrigger>
          </TabsList>

          {/* ============ TAB 1: INDICADORES MENSUALES (DESPLEGABLES) ============ */}
          <TabsContent value="indicadores" className="space-y-6">
            {/* Indicadores Generales (siempre visibles) */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-amber-400" />
                Indicadores Generales
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-amber-500">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sun className="w-4 h-4 text-amber-400" />
                      <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Generación Total</span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-slate-100">{GENERATION_TOTAL.kWhTotal.toFixed(0)}</p>
                    <p className="text-[10px] text-slate-500">kWh ({GENERATION_TOTAL.diasTotales} días)</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-blue-500">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-4 h-4 text-blue-400" />
                      <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Consumo Promedio</span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-slate-100">~975</p>
                    <p className="text-[10px] text-slate-500">kWh/mes (edificio SEPAL)</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-green-500">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Cobertura Promedio</span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-slate-100">~72%</p>
                    <p className="text-[10px] text-slate-500">de la demanda mensual</p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-emerald-500">
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Ahorro Total</span>
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-slate-100">{(GENERATION_TOTAL.ahorroCOP / 1000000).toFixed(1)}M</p>
                    <p className="text-[10px] text-slate-500">COP ({ENERGY_TARIFF_COP} COP/kWh)</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Gráfico general de comparación */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">Generación vs Consumo Mensual</CardTitle>
                <CardDescription className="text-slate-400">
                  Comparación de energía generada por el sistema FV vs consumo del edificio SEPAL (kWh)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72 sm:h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={monthlyComparison} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip
                        contentStyle={{ fontSize: 12, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="generacion" name="Generación FV" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={30} />
                      <Bar dataKey="deficit" name="Déficit (de red)" fill="#475569" radius={[4, 4, 0, 0]} barSize={30} />
                      <Line type="monotone" dataKey="consumo" name="Consumo Total" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Indicadores por Mes — Desplegables (Acordeón) */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-amber-400" />
                Indicadores por Mes (desplegable)
              </h3>
              <Accordion type="single" collapsible defaultValue="julio" className="space-y-3">
                {/* === JULIO === */}
                <AccordionItem value="julio" className="bg-slate-900/60 border border-slate-800 rounded-lg overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:bg-slate-800/30 text-slate-200 text-sm font-semibold no-underline">
                    <div className="flex items-center gap-2 w-full justify-between pr-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-amber-600 text-white text-[10px]">Julio 2026</Badge>
                        <span>{GENERATION_REAL.julio.kWhTotal.toFixed(1)} kWh generados</span>
                      </div>
                      <span className="text-xs text-green-400 font-normal">{GENERATION_REAL.julio.cobertura.toFixed(1)}% cobertura</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    {/* KPIs de Julio */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Generación Total</p>
                        <p className="text-lg font-bold text-amber-400">{GENERATION_REAL.julio.kWhTotal.toFixed(1)} kWh</p>
                        <p className="text-[9px] text-slate-500">{GENERATION_REAL.julio.diasMedidos} días medidos</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Promedio Diario</p>
                        <p className="text-lg font-bold text-slate-200">{GENERATION_REAL.julio.kWhDiario.toFixed(1)} kWh/día</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">CO₂ Evitado</p>
                        <p className="text-lg font-bold text-green-400">{CO2_MENSUAL.julio.toFixed(1)} kg</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Ahorro Económico</p>
                        <p className="text-lg font-bold text-emerald-400">${(AHORRO_MENSUAL.julio / 1000).toFixed(0)}k COP</p>
                      </div>
                    </div>
                    {/* Detalle Julio */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Consumo del edificio:</span>
                          <span className="font-semibold text-blue-400">{GENERATION_REAL.julio.consumoMes} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Déficit (de red):</span>
                          <span className="font-semibold text-red-400">{GENERATION_REAL.julio.diferencia.toFixed(1)} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Cobertura FV:</span>
                          <span className="font-semibold text-green-400">{GENERATION_REAL.julio.cobertura.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Potencia máxima registrada:</span>
                          <span className="font-semibold text-amber-400">{Math.max(...julyData.map(d => d.maxW))} W</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de mayor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {julyData.reduce((max, d) => d.kWh > max.kWh ? d : max, julyData[0])?.fechaCompleta} ({julyData.reduce((max, d) => d.kWh > max.kWh ? d : max, julyData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de menor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {julyData.reduce((min, d) => d.kWh < min.kWh ? d : min, julyData[0])?.fechaCompleta} ({julyData.reduce((min, d) => d.kWh < min.kWh ? d : min, julyData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <Progress value={GENERATION_REAL.julio.cobertura} className="h-2 mt-2 bg-slate-800" />
                      </div>
                      {/* Mini gráfico de Julio */}
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={julyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="fecha" tick={{ fontSize: 8, fill: '#94a3b8' }} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} />
                            <Tooltip
                              contentStyle={{ fontSize: 10, borderRadius: 6, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                              formatter={(v: number) => [`${v} kWh`, 'Generación']}
                            />
                            <Bar dataKey="kWh" fill="#f59e0b" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* === NOVIEMBRE === */}
                <AccordionItem value="noviembre" className="bg-slate-900/60 border border-slate-800 rounded-lg overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:bg-slate-800/30 text-slate-200 text-sm font-semibold no-underline">
                    <div className="flex items-center gap-2 w-full justify-between pr-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-600 text-white text-[10px]">Noviembre 2026</Badge>
                        <span>{GENERATION_REAL.noviembre.kWhTotal.toFixed(1)} kWh generados</span>
                      </div>
                      <span className="text-xs text-green-400 font-normal">{GENERATION_REAL.noviembre.cobertura.toFixed(1)}% cobertura</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    {/* KPIs de Noviembre */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Generación Total</p>
                        <p className="text-lg font-bold text-amber-400">{GENERATION_REAL.noviembre.kWhTotal.toFixed(1)} kWh</p>
                        <p className="text-[9px] text-slate-500">{GENERATION_REAL.noviembre.diasMedidos} días medidos</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Promedio Diario</p>
                        <p className="text-lg font-bold text-slate-200">{GENERATION_REAL.noviembre.kWhDiario.toFixed(1)} kWh/día</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">CO₂ Evitado</p>
                        <p className="text-lg font-bold text-green-400">{CO2_MENSUAL.noviembre.toFixed(1)} kg</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Ahorro Económico</p>
                        <p className="text-lg font-bold text-emerald-400">${(AHORRO_MENSUAL.noviembre / 1000).toFixed(0)}k COP</p>
                      </div>
                    </div>
                    {/* Detalle Noviembre */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Consumo del edificio:</span>
                          <span className="font-semibold text-blue-400">{GENERATION_REAL.noviembre.consumoMes} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Déficit (de red):</span>
                          <span className="font-semibold text-red-400">{GENERATION_REAL.noviembre.diferencia.toFixed(1)} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Cobertura FV:</span>
                          <span className="font-semibold text-green-400">{GENERATION_REAL.noviembre.cobertura.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Potencia máxima registrada:</span>
                          <span className="font-semibold text-amber-400">{Math.max(...novData.map(d => d.maxW))} W</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de mayor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {novData.reduce((max, d) => d.kWh > max.kWh ? d : max, novData[0])?.fechaCompleta} ({novData.reduce((max, d) => d.kWh > max.kWh ? d : max, novData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de menor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {novData.reduce((min, d) => d.kWh < min.kWh ? d : min, novData[0])?.fechaCompleta} ({novData.reduce((min, d) => d.kWh < min.kWh ? d : min, novData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <Progress value={GENERATION_REAL.noviembre.cobertura} className="h-2 mt-2 bg-slate-800" />
                      </div>
                      {/* Mini gráfico de Noviembre */}
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={novData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="fecha" tick={{ fontSize: 8, fill: '#94a3b8' }} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} />
                            <Tooltip
                              contentStyle={{ fontSize: 10, borderRadius: 6, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                              formatter={(v: number) => [`${v} kWh`, 'Generación']}
                            />
                            <Bar dataKey="kWh" fill="#22c55e" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* === DICIEMBRE === */}
                <AccordionItem value="diciembre" className="bg-slate-900/60 border border-slate-800 rounded-lg overflow-hidden">
                  <AccordionTrigger className="px-4 py-3 hover:bg-slate-800/30 text-slate-200 text-sm font-semibold no-underline">
                    <div className="flex items-center gap-2 w-full justify-between pr-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-600 text-white text-[10px]">Diciembre 2026 (parcial)</Badge>
                        <span>{GENERATION_REAL.diciembre.kWhTotal.toFixed(1)} kWh generados</span>
                      </div>
                      <span className="text-xs text-green-400 font-normal">{GENERATION_REAL.diciembre.cobertura.toFixed(1)}% cobertura</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    {/* KPIs de Diciembre */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Generación Total</p>
                        <p className="text-lg font-bold text-amber-400">{GENERATION_REAL.diciembre.kWhTotal.toFixed(1)} kWh</p>
                        <p className="text-[9px] text-slate-500">{GENERATION_REAL.diciembre.diasMedidos} días medidos</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Promedio Diario</p>
                        <p className="text-lg font-bold text-slate-200">{GENERATION_REAL.diciembre.kWhDiario.toFixed(1)} kWh/día</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">CO₂ Evitado</p>
                        <p className="text-lg font-bold text-green-400">{CO2_MENSUAL.diciembre.toFixed(1)} kg</p>
                      </div>
                      <div className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/50">
                        <p className="text-[10px] text-slate-500 mb-1">Ahorro Económico</p>
                        <p className="text-lg font-bold text-emerald-400">${(AHORRO_MENSUAL.diciembre / 1000).toFixed(0)}k COP</p>
                      </div>
                    </div>
                    {/* Detalle Diciembre */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Consumo estimado (9 días):</span>
                          <span className="font-semibold text-blue-400">{GENERATION_REAL.diciembre.consumoMes} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Déficit (de red):</span>
                          <span className="font-semibold text-red-400">{GENERATION_REAL.diciembre.diferencia.toFixed(1)} kWh</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Cobertura FV:</span>
                          <span className="font-semibold text-green-400">{GENERATION_REAL.diciembre.cobertura.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Potencia máxima registrada:</span>
                          <span className="font-semibold text-amber-400">{Math.max(...decData.map(d => d.maxW))} W</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de mayor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {decData.reduce((max, d) => d.kWh > max.kWh ? d : max, decData[0])?.fechaCompleta} ({decData.reduce((max, d) => d.kWh > max.kWh ? d : max, decData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700/50 pb-1">
                          <span className="text-slate-400">Día de menor generación:</span>
                          <span className="font-semibold text-slate-200">
                            {decData.reduce((min, d) => d.kWh < min.kWh ? d : min, decData[0])?.fechaCompleta} ({decData.reduce((min, d) => d.kWh < min.kWh ? d : min, decData[0])?.kWh} kWh)
                          </span>
                        </div>
                        <Progress value={GENERATION_REAL.diciembre.cobertura} className="h-2 mt-2 bg-slate-800" />
                      </div>
                      {/* Mini gráfico de Diciembre */}
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={decData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="fecha" tick={{ fontSize: 8, fill: '#94a3b8' }} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} />
                            <Tooltip
                              contentStyle={{ fontSize: 10, borderRadius: 6, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                              formatter={(v: number) => [`${v} kWh`, 'Generación']}
                            />
                            <Bar dataKey="kWh" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Resumen técnico */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg text-slate-100 flex items-center gap-2">
                  <Info className="w-5 h-5 text-slate-500" />
                  Resumen Técnico del Sistema
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <Sun className="w-4 h-4 text-amber-400" /> Paneles FV
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Fabricante:</span> {PANELS.brand}</p>
                      <p><span className="font-medium text-slate-300">Cantidad:</span> {PANELS.count} × {PANELS.wpPerPanel}W = {PANELS.totalKwp} kWp</p>
                      <p><span className="font-medium text-slate-300">Tipo:</span> {PANELS.cellType}</p>
                      <p><span className="font-medium text-slate-300">Eficiencia:</span> {PANELS.efficiency}%</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <Zap className="w-4 h-4 text-red-400" /> Inversor
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Modelo:</span> {INVERTER.brand} {INVERTER.model}</p>
                      <p><span className="font-medium text-slate-300">Potencia AC:</span> {INVERTER.pacNominal/1000} kW</p>
                      <p><span className="font-medium text-slate-300">MPPT:</span> {INVERTER.mpptCount}</p>
                      <p><span className="font-medium text-slate-300">DC/AC:</span> {STRINGS.dcAcRatio.toFixed(2)} (22%)</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <Activity className="w-4 h-4 text-green-400" /> Configuración
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Strings:</span> {STRINGS.count}×{STRINGS.modulesPerString} paneles</p>
                      <p><span className="font-medium text-slate-300">Estructura:</span> {STRINGS.structure.length}m × {STRINGS.structure.width}m</p>
                      <p><span className="font-medium text-slate-300">Altitud:</span> {SYSTEM.altitude} m.s.n.m.</p>
                      <p><span className="font-medium text-slate-300">Ubicación:</span> Pasto, Nariño</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <CloudSun className="w-4 h-4 text-blue-400" /> SCADA
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Plataforma:</span> {INVERTER.monitoringPlatform}</p>
                      <p><span className="font-medium text-slate-300">Datalogger:</span> {INVERTER.datalogger}</p>
                      <p><span className="font-medium text-slate-300">Frecuencia:</span> 5 min</p>
                      <a
                        href="http://server.growatt.com/login/toSharePlant/079659030ED9BD7F39C63923CCC3AC4931A277FF0A0C723A8CFA8F417E2C8FEC1897391103B785CBEEE7731C2BE67020"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1 mt-1"
                      >
                        Ver en Growatt <ChevronRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ============ TAB 2: CONSUMO vs GENERACIÓN ============ */}
          <TabsContent value="consumo" className="space-y-6">
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">Consumo Histórico del Edificio SEPAL (kWh)</CardTitle>
                <CardDescription className="text-slate-400">
                  Histórico de consumo de energía activa 2024-2026 y promedio mensual
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72 sm:h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={MONTHS.map((m, i) => ({
                        month: m,
                        '2024': CONSUMPTION[2024][i],
                        '2025': CONSUMPTION[2025][i],
                        '2026': CONSUMPTION[2026][i] > 0 ? CONSUMPTION[2026][i] : undefined,
                        'Promedio': CONSUMPTION.avgMonthly[i],
                      }))}
                      margin={{ top: 5, right: 5, bottom: 5, left: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip
                        contentStyle={{ fontSize: 12, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Line type="monotone" dataKey="2024" stroke="#64748b" strokeWidth={2} dot={{ r: 2 }} />
                      <Line type="monotone" dataKey="2025" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2 }} />
                      <Line type="monotone" dataKey="2026" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="4 4" />
                      <Line type="monotone" dataKey="Promedio" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="2 4" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Generación diaria por mes */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">Generación Diaria de la Planta FV</CardTitle>
                <CardDescription className="text-slate-400">
                  Energía generada por día (kWh) - Datos reales del inversor Growatt MIN 6000TL-X2
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Julio */}
                  <div>
                    <h4 className="text-sm font-semibold text-amber-400 mb-2 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4" />
                      Julio 2026 — Total: {GENERATION_REAL.julio.kWhTotal.toFixed(1)} kWh ({GENERATION_REAL.julio.diasMedidos} días)
                    </h4>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={julyData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="fecha" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <Tooltip
                            contentStyle={{ fontSize: 11, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                            formatter={(value: number) => [`${value} kWh`, 'Generación']}
                            labelFormatter={(label) => `Día ${label}`}
                          />
                          <Bar dataKey="kWh" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Noviembre */}
                  <div>
                    <h4 className="text-sm font-semibold text-green-400 mb-2 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4" />
                      Noviembre 2026 — Total: {GENERATION_REAL.noviembre.kWhTotal.toFixed(1)} kWh ({GENERATION_REAL.noviembre.diasMedidos} días)
                    </h4>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={novData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="fecha" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <Tooltip
                            contentStyle={{ fontSize: 11, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                            formatter={(value: number) => [`${value} kWh`, 'Generación']}
                            labelFormatter={(label) => `Día ${label}`}
                          />
                          <Bar dataKey="kWh" fill="#22c55e" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Diciembre */}
                  <div>
                    <h4 className="text-sm font-semibold text-blue-400 mb-2 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4" />
                      Diciembre 2026 (parcial) — Total: {GENERATION_REAL.diciembre.kWhTotal.toFixed(1)} kWh ({GENERATION_REAL.diciembre.diasMedidos} días)
                    </h4>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={decData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="fecha" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                          <Tooltip
                            contentStyle={{ fontSize: 11, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                            formatter={(value: number) => [`${value} kWh`, 'Generación']}
                            labelFormatter={(label) => `Día ${label}`}
                          />
                          <Bar dataKey="kWh" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabla de datos diarios */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm sm:text-base text-slate-100">Detalle de Generación Diaria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="min-w-[500px]">
                    <div className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-2 text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800">
                      <span>Fecha</span>
                      <span className="text-right">Generación (kWh)</span>
                      <span className="text-right">Potencia Máx (W)</span>
                      <span className="text-right">Mes</span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {dailyChartData.map((d, i) => (
                        <div key={i} className="grid grid-cols-[1fr_1fr_1fr_1fr] gap-2 text-xs py-1.5 border-b border-slate-800/50 hover:bg-slate-800/30">
                          <span className="text-slate-400">{d.fechaCompleta}</span>
                          <span className="text-right font-medium text-amber-400">{d.kWh}</span>
                          <span className="text-right text-slate-400">{d.maxW}</span>
                          <span className="text-right text-slate-400">
                            {d.mes === '07' ? 'Julio' : d.mes === '11' ? 'Noviembre' : 'Diciembre'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ============ TAB 3: ANÁLISIS AMBIENTAL Y RIESGOS ============ */}
          <TabsContent value="ambiental" className="space-y-6">
            {/* KPIs Ambientales */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-green-500">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-4 h-4 text-green-400" />
                    <span className="text-[10px] sm:text-xs text-slate-400 font-medium">CO₂ Evitado (Total)</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-100">{GENERATION_TOTAL.co2Evitado.toFixed(1)}</p>
                  <p className="text-[10px] text-slate-500">kg CO₂ (58 días)</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-emerald-500">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TreePine className="w-4 h-4 text-emerald-400" />
                    <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Árboles Equiv.</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-100">{Math.round(GENERATION_TOTAL.co2Evitado / 21)}</p>
                  <p className="text-[10px] text-slate-500">árboles (58 días)</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-amber-500">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Ahorro Económico</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-100">{(GENERATION_TOTAL.ahorroCOP / 1000000).toFixed(1)}M</p>
                  <p className="text-[10px] text-slate-500">COP (58 días)</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/60 border-slate-800 border-l-4 border-l-teal-500">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    <span className="text-[10px] sm:text-xs text-slate-400 font-medium">CO₂ Anual Estimado</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-slate-100">{(GENERATION_TOTAL.co2AnualEstimado / 1000).toFixed(1)}</p>
                  <p className="text-[10px] text-slate-500">ton CO₂/año</p>
                </CardContent>
              </Card>
            </div>

            {/* Información sobre el precio del kWh y factor CO2 */}
            <Card className="bg-slate-900/40 border-slate-800 border-dashed">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-1 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                      Precio kWh Colombia (vigente 2026)
                    </h4>
                    <p className="text-slate-400">
                      <span className="font-medium text-amber-400">{ENERGY_TARIFF_COP.toLocaleString()} COP/kWh</span> — Tarifa comercial promedio basada en tarifas de EPM/Enel 2026. Fuente: Minenergía, resolución tarifaria vigente.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-300 mb-1 flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5 text-green-400" />
                      Factor de emisión CO₂ Colombia
                    </h4>
                    <p className="text-slate-400">
                      <span className="font-medium text-green-400">{CO2_FACTOR} kg CO₂/kWh</span> — Factor promedio del grid eléctrico colombiano. Fuente: XM/UPME. Colombia tiene un grid relativamente limpio (~70% hidroeléctrica).
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CO2 por mes */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">CO₂ Evitado por Mes</CardTitle>
                <CardDescription className="text-slate-400">
                  Reducción de emisiones de CO₂ basada en la generación real medida (kg CO₂)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72 sm:h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={co2Data} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} label={{ value: 'kg CO₂', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#94a3b8' } }} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} label={{ value: 'kWh', angle: 90, position: 'insideRight', style: { fontSize: 10, fill: '#94a3b8' } }} />
                      <Tooltip
                        contentStyle={{ fontSize: 12, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar yAxisId="left" dataKey="co2" name="CO₂ Evitado (kg)" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={40} />
                      <Line yAxisId="right" type="monotone" dataKey="generacion" name="Generación (kWh)" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Ahorro económico por mes */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">Ahorro Económico por Mes</CardTitle>
                <CardDescription className="text-slate-400">
                  Ahorro en COP basado en {ENERGY_TARIFF_COP.toLocaleString()} COP/kWh (tarifa comercial vigente Colombia 2026)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={savingsData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} label={{ value: 'Miles COP', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#94a3b8' } }} />
                      <Tooltip
                        contentStyle={{ fontSize: 12, borderRadius: 8, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }}
                        formatter={(value: number) => [`$${value.toLocaleString()} mil COP`, 'Ahorro']}
                      />
                      <Bar dataKey="ahorro" name="Ahorro (miles COP)" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Escenarios de expansión */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg text-slate-100">Escenarios de Expansión Ambiental</CardTitle>
                <CardDescription className="text-slate-400">
                  Impacto ambiental y económico según diferentes capacidades del sistema FV
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.values(ENVIRONMENTAL_SCENARIOS).map((scenario, i) => (
                    <div key={i} className={`p-3 rounded-lg border ${i === 0 ? 'bg-amber-950/30 border-amber-800/50' : 'bg-slate-800/30 border-slate-700/50'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={i === 0 ? 'default' : 'outline'} className={i === 0 ? 'bg-amber-600' : 'border-slate-600 text-slate-300'}>
                            {scenario.name}
                          </Badge>
                          <span className="text-sm font-medium text-slate-300">{scenario.kwp} kWp</span>
                        </div>
                        <span className="text-sm font-bold text-green-400">{scenario.coberturaAnual}% cobertura</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <p className="text-slate-500">CO₂ evitado/año</p>
                          <p className="font-semibold text-slate-200">{scenario.co2Anual.toLocaleString()} kg</p>
                        </div>
                        <div>
                          <p className="text-slate-500">Árboles equiv.</p>
                          <p className="font-semibold text-slate-200">{scenario.treesEquivalent}</p>
                        </div>
                        <div>
                          <p className="text-slate-500">Ahorro/año</p>
                          <p className="font-semibold text-amber-400">${(scenario.ahorroCOP / 1000000).toFixed(1)}M COP</p>
                        </div>
                      </div>
                      <Progress value={Math.min(scenario.coberturaAnual, 100)} className="h-1.5 mt-2 bg-slate-800" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contexto ambiental del sitio */}
            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-base sm:text-lg text-slate-100 flex items-center gap-2">
                  <CloudSun className="w-5 h-5 text-blue-400" />
                  Contexto Ambiental del Sitio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2 p-3 rounded-lg bg-slate-800/30">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-blue-400" /> Ubicación
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Ciudad:</span> Pasto, Nariño</p>
                      <p><span className="font-medium text-slate-300">Lat/Lon:</span> {SYSTEM.coordinates.lat}°, {SYSTEM.coordinates.lon}°</p>
                      <p><span className="font-medium text-slate-300">Altitud:</span> {SYSTEM.altitude} m.s.n.m.</p>
                      <p><span className="font-medium text-slate-300">Clima:</span> Ecuatorial de alta montaña</p>
                      <p><span className="font-medium text-slate-300">Irradiancia:</span> ~4.5-5.5 kWh/m²/día</p>
                    </div>
                  </div>
                  <div className="space-y-2 p-3 rounded-lg bg-slate-800/30">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-amber-400" /> Condiciones
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Temp. promedio:</span> 12-14°C</p>
                      <p><span className="font-medium text-slate-300">Temp. rango:</span> 6-22°C</p>
                      <p><span className="font-medium text-slate-300">Humedad:</span> 70-85%</p>
                      <p><span className="font-medium text-slate-300">Precipitación:</span> 800-1000 mm/año</p>
                      <p><span className="font-medium text-slate-300">Viento:</span> &lt; 3 m/s</p>
                    </div>
                  </div>
                  <div className="space-y-2 p-3 rounded-lg bg-slate-800/30">
                    <h4 className="font-semibold text-sm text-slate-300 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-amber-400" /> Consideraciones
                    </h4>
                    <div className="text-xs space-y-1 text-slate-400">
                      <p><span className="font-medium text-slate-300">Altitud alta:</span> +15-20% irradiancia UV</p>
                      <p><span className="font-medium text-slate-300">Nubosidad:</span> Frecuente por la tarde</p>
                      <p><span className="font-medium text-slate-300">Degradación UV:</span> Acelerada vs. nivel del mar</p>
                      <p><span className="font-medium text-slate-300">Bifacial:</span> Alto potencial por albedo</p>
                      <p><span className="font-medium text-slate-300">Temp. operación:</span> Favorable (menos pérdida)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/60 bg-[#0d1320]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>Sistema FV Piloto SEPAL S.A. E.S.P. — Producto 2: Obtención de Indicadores y Demanda</p>
            <p>Growatt MIN 6000TL-X2 | {PANELS.totalKwp} kWp | Tarifa: {ENERGY_TARIFF_COP} COP/kWh</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
