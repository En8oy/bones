# Bones: esqueleto Expo + React Native Web

Esqueleto para arrancar rápido una app **móvil + web** (iOS, Android y web estática) con:
Expo SDK 58 · Expo Router · React Native Paper (MD3) · Zod + react-hook-form · estado global persistido · auth simulada con rutas protegidas · layout responsive · skeleton loaders · modo oscuro · Error Boundary global · variables de entorno validadas · Jest + Testing Library · deploy en Vercel.

## Empezar un proyecto nuevo

1. **Marca:** edita `src/config/brand.ts`. Con eso cambian el nombre, los colores (claro y oscuro se calculan solos), el logo, la tipografía, el idioma, la moneda, los textos legales y el panel del login.
2. **Imágenes:** reemplaza los archivos de `assets/brand/` (`icon.png` 1024×1024, `splash-icon.png`, `favicon.png`, `android-icon-*`). Si tienes un logo, agrega `assets/brand/logo.png` y ponlo en `brand.logo.image`.
3. **Entorno:** copia `.env.example` a `.env` y define `EXPO_PUBLIC_API_URL` si hay API real (se valida en `src/config/env.ts`).
4. **Datos:** cambia `src/data/sample.ts` por tu dominio (o por llamadas a la API con `fetchJson`). Para una API real de auth, sustituye las funciones de `src/data/auth.ts` y conserva sus firmas.
5. **Pantallas:** las de `src/app/` son plantillas. Copia `(tabs)/explore.tsx` y `details/[id].tsx` como base de lista y detalle.
6. **Estado:** agrega tu estado global en `src/data/store.tsx` (hay instrucciones en el archivo).

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run web` | Servidor de desarrollo en el navegador |
| `npm start` | Servidor de desarrollo (Expo Go / simuladores) |
| `npm run check` | TypeScript + lint + tests |
| `npm test` / `npm run test:watch` | Tests (Jest + Testing Library) |
| `npm run build:web` | Export estático a `dist/` |
| `npm run preview` | Build y servir `dist/` localmente |
| `npm run deploy` | Build y publicar en Vercel (producción) |

Cuenta demo: `demo@demo.com` / `Demo1234` (configurable en `brand.demoUser`).

## Páginas incluidas

| Ruta | Acceso | Descripción |
|---|---|---|
| `/login`, `/register`, `/forgot-password` | Invitados | Formularios con Zod; panel de marca en escritorio |
| `/` (Inicio) | Privada | Plantilla de dashboard |
| `/explore` → `/details/[id]` | Privada | Plantilla de lista (búsqueda, grid, skeleton) y detalle |
| `/profile`, `/edit-profile` | Privada | Perfil, tema claro/oscuro, cerrar sesión |
| `/terms`, `/privacy` | Pública | Plantillas legales |

Las convenciones para trabajar con IA están en `CLAUDE.md`.
