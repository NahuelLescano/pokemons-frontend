# 🧬 Pokemon Manager

Aplicación **frontend** en TypeScript/HTML/Bulma que usa la [API](https://github.com/NahuelLescano/pokemons-api-ts) de pokemons de pokemons.

---

## 🚀 Inicio rápido

### Prerrequisitos
- **Node.js** 20+
- **pnpm**

## 🎨 Frontend (poke-front)

### Stack
- **TypeScript** compilado con **esbuild**
- **HTML** plano + **Bulma CSS** (CDN)
- **Sin frameworks** (React, Vue, etc.)

### Scripts
```bash
pnpm dev      # Dev server con watch + live reload (puerto 8000)
pnpm build    # Build producción → dist/app.js
pnpm typecheck # Verificación de tipos
```

### Características
- ✅ Listado en tabla con badges de color por tipo/rareza
- ✅ Filtro por tipo (dropdown)
- ✅ Modal Crear / Editar (validación)
- ✅ Eliminar con confirmación
- ✅ Toasts de éxito/error
- ✅ Responsive (mobile-first)
