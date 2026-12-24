@AGENTS.md

# Esqueleto: app móvil + web (Expo SDK 58 + React Native Web)

Base reutilizable para construir rápido una app que corre en iOS, Android y web, y se publica como web estática. **Reutiliza lo que existe antes de crear algo nuevo.** Las páginas incluidas son plantillas: sustituye su contenido de ejemplo por el del proyecto. Sigue TODAS las reglas de este archivo sin que te las pidan.

## 1. Todo centralizado: dónde vive cada cosa
| Qué | Único lugar | Nunca |
|---|---|---|
| Marca (nombre, logo, colores, radio, fuentes, locale, moneda, legal, demo) | `src/config/brand.ts` | hex, nombre de la app ni textos legales dentro de componentes |
| Variables de entorno | `src/config/env.ts` (Zod) + `.env` / `.env.example` | `process.env` fuera de `env.ts` |
| Import de configuración | `import { brand, env } from '@/config'` | |
| Config de Expo (nombre, iconos, splash, PWA) | `app.config.ts` (lee `brand.ts`) | editar branding ahí |
| Tokens de diseño (paletas, spacing, radius) | `src/constants/theme.ts` (derivados de brand) → `paper-theme.ts` | `StyleSheet` con colores fijos |
| Imágenes de marca | `assets/brand/` | |
| Validación y mensajes de formularios | `src/lib/schemas.ts` (Zod) | validar a mano en componentes |
| Llamadas HTTP | `src/lib/api.ts` (`api()` / `fetchJson`) | `fetch` directo en pantallas |
| Servicios / datos | `src/data/*.ts` (funciones async; hoy mocks) | lógica de datos dentro de pantallas |
| Estado global | `src/data/store.tsx` (`useAppStore`) | Redux, Zustand o contextos sueltos |
| Logs y errores | `src/lib/logger.ts` | `console.*` suelto |
| Formato de dinero, números y fechas | `src/lib/format.ts` (usa `brand.locale`) | `toLocaleString` con locale fijo |
| Textos legales | `src/content/legal.ts` | |
| Helpers de test | `src/test/render.tsx` | |

## 2. Stack obligatorio: úsalo SIEMPRE
- **UI: React Native Paper (MD3).** `Button`, `TextInput`, `Card`, `List.Item`, `Chip`, `Searchbar`, `Dialog` + `Portal`, `SegmentedButtons`, `Avatar`, `Icon`, `IconButton`, `Text` con `variant`. No crees botones, inputs ni cards a mano. No uses shadcn, Tamagui ni NativeWind.
- **Logo:** `<Logo />` (`@/components/logo`). **Iconos:** nombres de MaterialCommunityIcons.
- **Formularios:** react-hook-form + **Zod 4** + `zodResolver`. Schema en `schemas.ts` y tipo con `z.infer`. Campos con `FormTextInput` / `FormCheckbox`. Envío: `onPress={() => onSubmit()}`.
  - Zod 4: `z.email()`, `z.url()` (no `z.string().email()`); mensajes con un string o `{ error }`.
- **Estado global:** `useAppStore()`. Agrega estado siguiendo los 3 pasos del comentario de `store.tsx`.
- **Toast:** `useToast()` → `toast('Guardado')` o `toast({ message, action })`.
- **Datos async:** `useAsync(fn, deps)` → {data, loading, error, reload, refresh, refreshing} (ya registra errores en el logger).
- **Carga = skeleton, no spinner:** `SkeletonGrid` (+ `SkeletonSearchHeader`), `DetailSkeleton`, `DashboardSkeleton`, o uno propio con `SkeletonGroup` + `Skeleton` (`width`, `height`, `circle`, `aspectRatio`) + `SkeletonText`. Errores y vacíos: `ErrorState` y `EmptyState`.
- **Errores de render:** el root layout exporta `ErrorBoundary` (`components/app-error.tsx`). Para un manejo específico, exporta `ErrorBoundary` en esa ruta (`ErrorBoundaryProps` de expo-router).

## 3. Responsive (web + mobile), siempre
- `useResponsive()` → `isMobile` < 768 ≤ `isTablet` < 1200 ≤ `isDesktop`, `isWide`, `columns` (de 1 a 4), `gutter`.
- Tabs: barra inferior en celular y barra lateral en pantallas anchas (ya configurado).
- `<Screen width="narrow|medium|wide|full">`: narrow = formularios/perfil, medium = lectura/legal, wide = dashboards/grids/detalle. El `footer` es fijo en celular e inline en pantallas anchas.
- Listas de cards: `GridList` + `MediaCard`. Detalle en `isWide` = 2 columnas. Auth: `AuthShell`.
- Verifica a 400px, ~900px y 1440px.

## 4. Buenas prácticas de React (obligatorias)
- **Estado mínimo:** lo que se puede calcular de props o estado se calcula en el render, no se guarda en `useState` ni se sincroniza con `useEffect`.
- **`useEffect` solo para sincronizar con sistemas externos** (suscripciones, APIs del sistema). Nunca para transformar datos ni para reaccionar a eventos (eso va en el handler).
- **Estado lo más local posible.** Al store global solo va lo que comparten varias pantallas.
- **No uses `useMemo`, `useCallback` ni `memo` por defecto:** el React Compiler ya memoiza. Úsalos solo con una razón medida.
- **No leas `ref.current` durante el render** (regla del compiler). Para valores creados una vez: `useState(() => valor)`.
- **`key` estables** (el id, nunca el índice).
- **Componentes pequeños** (máx. ~200 líneas, una responsabilidad). Si crece, extrae subcomponentes o hooks a `src/hooks/`.
- **Composición antes que props booleanas** (`children`, `footer`, `action` en lugar de `showX`/`isY`).
- **TypeScript estricto:** sin `any` (si es inevitable, coméntalo); tipos de formularios y API inferidos de Zod.

## 5. Buenas prácticas de React Native
- **Listas siempre virtualizadas** (`GridList`/`FlatList`), nunca `.map` de listas largas dentro de un `ScrollView`.
- **Estilos en `StyleSheet.create` fuera del componente.** Valores dinámicos solo como overrides puntuales.
- **Imágenes con `expo-image`** y tamaño o `aspectRatio` definido (que el layout no salte).
- **Safe area y teclado:** usa `<Screen>` (ya incluye `SafeAreaView` y `KeyboardAvoidingView`).
- **Animaciones** con Reanimated o el driver nativo; nunca animes en el hilo de JS con `setState`.
- **Código por plataforma** con archivos `.web.tsx` / `.native.tsx`, no `Platform.OS` regado.
- **Áreas táctiles ≥ 44×44** (o `hitSlop`) y retroalimentación al presionar.
- **react-native-web ignora valores `undefined`** en arrays de estilos: no los uses para "quitar" un estilo.

## 6. Accesibilidad (siempre)
- `accessibilityLabel` en todo botón que solo tenga icono. `accessibilityRole` y `accessibilityState` en los elementos interactivos personalizados.
- No transmitas información solo con color. Respeta el contraste (usa los tokens `primaryText`/`text`).
- Los formularios muestran el error junto al campo (ya lo hace `FormTextInput`).

## 7. Datos, red y seguridad
- **Pantalla → servicio (`src/data`) → `api()`.** Las pantallas no conocen URLs ni `fetch`.
- **Valida las respuestas de la API con Zod:** `api('/items', { schema: z.array(ItemSchema) })`.
- **Errores visibles y recuperables:** `ErrorState` con `onRetry`. Mensajes en español y comprensibles (no stack traces).
- **Nada secreto en el cliente:** todo `EXPO_PUBLIC_*` y todo el bundle de web es público.
- Mocks y API real con las mismas firmas; `env.useMocks` decide.

## 8. Pruebas
- Jest (`jest-expo`) + React Native Testing Library. Tests junto al código en `__tests__/` (`*.test.ts(x)`).
- **RNTL v14: `render` y `fireEvent` son async → siempre `await`.** Usa `await renderWithProviders(<X />)` de `@/test/render` (incluye Paper, store y toast).
- Busca elementos como los ve el usuario (`getByText`, `getByRole`, `getByLabelText`), no por testID salvo necesidad.
- Mínimo por feature nueva: un test del schema o la lógica pura y uno del componente principal.

## 9. Estructura
- `src/app/` (Expo Router). `_layout.tsx`: providers + `ErrorBoundary` + **rutas protegidas** (`Stack.Protected` con `guard` + `redirectTo` = **nombre** de la ruta).
  - Privadas: `(tabs)/index` (plantilla de dashboard), `(tabs)/explore` (plantilla de lista), `(tabs)/profile`, `details/[id]` (plantilla de detalle), `edit-profile`.
  - Solo para invitados: `login`, `register`, `forgot-password`. Públicas: `terms`, `privacy`, `+not-found`.
  - Nueva pantalla privada: crea el archivo y regístralo en el `Stack.Protected guard={isAuthed}`. Nueva pestaña: en `(tabs)/_layout.tsx`.
- `src/components/`: `ui/` (Screen, Section, GridList, estados, skeletons), `form/`, `logo`, `media-card`, `auth-shell`, `auth-header`, `legal-page`, `screen-skeletons`, `toast`, `app-error`.
- `src/config/` (brand, env) · `src/constants/` (theme, paper-theme) · `src/data/` (auth, sample, store) · `src/hooks/` · `src/lib/` (api, schemas, format, color, storage, logger) · `src/content/` · `src/test/`.

## 10. Flujo de trabajo
- Expo SDK 58, TS 6, Zod 4 y RNTL 14 cambiaron APIs: ante la duda, `npx @expo/agent-cli docs:search` o la doc oficial; no confíes en la memoria.
- Instala paquetes con `npx expo install <pkg>` (dev: `npx expo install <pkg> -- --dev`, y verifica que quedó en `devDependencies`).
- **Antes de dar algo por terminado:** `npm run check` (tsc + lint + tests) y `npm run build:web`. Revisa la UI en el navegador en los 3 anchos.
- Commits pequeños con mensajes claros.
- Anota en `../NOTES.md` cada decisión relevante y cada corrección hecha a lo que propuso la IA.
- Deploy: `npm run deploy` (export + vercel --prod). Es una SPA (`web.output: "single"` + rewrites en `vercel.json`).
