# Gastos Compartidos

Aplicación web para gestionar gastos compartidos entre grupos de personas (reuniones, viajes, cenas, parrilladas, etc.).

## Características

- **Grupos**: crear, editar y eliminar grupos de eventos
- **Participantes**: gestionar integrantes del grupo
- **Gastos**: registrar gastos con descripción, monto, fecha, pagador, categoría y observaciones
- **Resumen financiero**: cálculo automático de cuotas y balances por persona
- **Dashboard**: gráficos por categoría y por participante, últimos gastos
- **Historial**: buscador, filtros por categoría/fecha, ordenamiento por monto o fecha
- **Persistencia**: datos guardados en localStorage del navegador

## Tecnologías

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Recharts (gráficos)
- Lucide React (iconos)

## Inicio rápido

```bash
cd gastos-compartidos
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Previsualizar build de producción |

## Ejemplo incluido

Al iniciar sin datos, puedes usar **"Cargar ejemplo"** para ver un grupo demo con Juan, Ana y Pedro (el caso del enunciado: Bs. 600 total, Bs. 200 por persona).

## Estructura del proyecto

```
src/
├── components/     # UI reutilizable y componentes de dominio
├── context/        # Estado global (grupos) y notificaciones
├── pages/          # HomePage y GroupPage
├── types/          # Tipos TypeScript
└── utils/          # Cálculos, formato y almacenamiento
```
