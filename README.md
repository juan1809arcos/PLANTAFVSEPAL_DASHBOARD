# SEPAL - Dashboard Sistema Fotovoltaico

Aplicación web con dashboards interactivos para el sistema fotovoltaico piloto de SEPAL S.A. E.S.P. en La Riviera, Pasto, Nariño.

## Producto 2: Obtención de Indicadores, Demanda y Análisis de Escenarios Ambientales y Riesgos

### Contenido

**Tab 1 — Indicadores y Demanda:**
- 6 KPIs principales (generación diaria, pico, demanda, autosuficiencia, CO₂, ahorro)
- Generación vs Consumo mensual
- Perfil horario de generación
- Cobertura por mes
- Radar de evaluación del sistema
- Consumo por año (2024-2026)
- Resumen técnico del sistema (paneles, inversor, SCADA)

**Tab 2 — Análisis Ambiental y Riesgos:**
- Impacto ambiental (CO₂, árboles, ahorro, hogares)
- CO₂ evitado por mes
- 5 escenarios de expansión
- Matriz de riesgos (severidad vs probabilidad)
- Tabla de 8 riesgos identificados con mitigación
- Contexto ambiental del sitio

### Datos del sistema

- **Inversor:** Growatt MIN 6000TL-X2 (6 kW, 2 MPPT)
- **Paneles:** 12 × Viesolar 610W bifacial = 7.32 kWp
- **Ubicación:** La Riviera, Cra. 33 #20-62, Pasto, Nariño (2527 m.s.n.m.)
- **SCADA:** Growatt ShineServer

---

## Cómo ejecutar localmente

### Requisitos
- Node.js 18+ o Bun
- npm, yarn, pnpm o bun

### Pasos

```bash
# 1. Instalar dependencias
npm install
# o
bun install

# 2. Ejecutar en modo desarrollo
npm run dev
# o
bun run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

### Compilar para producción

```bash
npm run build
npm run start
```

---

## Despliegue en Vercel (recomendado) — GRATIS

### Opción A: Subir a GitHub y conectar con Vercel (más fácil)

1. **Crear cuenta en GitHub** (si no tienes): https://github.com/signup
2. **Crear cuenta en Vercel** (con la misma cuenta de GitHub): https://vercel.com/signup
3. **Crear un repositorio nuevo en GitHub:**
   - Ve a https://github.com/new
   - Nombre: `sepal-dashboard`
   - Marca "Private" o "Public" según prefieras
   - Click "Create repository"
4. **Subir el código:**
   - Descarga este proyecto completo (.zip)
   - Descomprímelo en tu computadora
   - En terminal, dentro de la carpeta:
     ```bash
     git init
     git add .
     git commit -m "Dashboard SEPAL inicial"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/sepal-dashboard.git
     git push -u origin main
     ```
5. **Conectar con Vercel:**
   - Ve a https://vercel.com/new
   - Selecciona tu repositorio `sepal-dashboard`
   - Vercel detecta automáticamente que es Next.js
   - Click "Deploy"
   - En 1-2 minutos tendrás tu URL pública tipo: `sepal-dashboard.vercel.app`

### Opción B: Deploy directo con Vercel CLI

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Iniciar sesión
vercel login

# 3. Desde la carpeta del proyecto:
vercel

# 4. Para producción:
vercel --prod
```

---

## Despliegue en Netlify (alternativa gratuita)

1. Sube el código a GitHub (igual que Vercel paso 1-4)
2. Ve a https://app.netlify.com/start
3. Conecta tu repositorio
4. Configuración:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click "Deploy site"

---

## Despliegue en Cloudflare Pages (alternativa)

1. Sube a GitHub
2. Ve a https://dash.cloudflare.com → Workers & Pages → Create
3. Conecta tu repositorio
4. Framework preset: Next.js
5. Deploy

---

## Estructura del proyecto

```
sepal-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Layout raíz (metadata, fuentes)
│   │   ├── page.tsx          # Página principal con todos los dashboards
│   │   └── globals.css       # Estilos globales (Tailwind)
│   ├── components/
│   │   └── ui/               # Componentes shadcn/ui
│   ├── lib/
│   │   └── constants.ts      # ⭐ TODOS LOS DATOS DEL SISTEMA (modificar aquí)
│   └── hooks/
├── public/                   # Assets estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Cómo modificar los datos

Todos los datos están centralizados en **`src/lib/constants.ts`**:

```typescript
export const SYSTEM = { ... }      // Datos del sistema
export const INVERTER = { ... }    // Datos del inversor
export const PANELS = { ... }      // Datos de paneles
export const STRINGS = { ... }     // Configuración de strings
export const CONSUMPTION = { ... } // Datos de consumo (2024-2026)
export const MONTHLY_GENERATION = [...] // Generación mensual estimada
export const RISKS = [...]         // Lista de riesgos
export const ENVIRONMENTAL_SCENARIOS = { ... } // Escenarios
```

Solo edita este archivo y los dashboards se actualizan automáticamente.

## Tecnologías

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4** (estilos)
- **shadcn/ui** (componentes)
- **Recharts** (gráficos)
- **Lucide React** (iconos)

## Licencia

Proyecto privado para SEPAL S.A. E.S.P.
