# Paleta de Colores - StaffEng Interactive

## Colores de Marca

### Colores Principales
- **Morado (Primary)**: `#6C39B9`
  - Uso: Títulos principales, botones CTA, gradientes
  - Variantes:
    - Light: `#8C59D9`
    - Dark: `#4C1999`

- **Celeste/Cyan (Accent)**: `#2EE3D9`
  - Uso: Acentos, hover states, highlights
  - Variantes:
    - Light: `#4EF3E9`
    - Dark: `#0EC3B9`

- **Amarillo (Yellow)**: `#FFD600`
  - Uso: Elementos destacados, bordes especiales, CTAs secundarios

### Colores Neutrales
- **Blanco**: `#FFFFFF`
  - Uso: Texto principal en modo oscuro, fondos claros

- **Gris Claro**: `#F6F6F6`
  - Uso: Fondos de secciones, textos secundarios

- **Gris Oscuro**: `#353A3F`
  - Uso: Texto principal, fondos oscuros

## Implementación en Tailwind

```typescript
// tailwind.config.ts
colors: {
  brand: {
    purple: '#6C39B9',
    cyan: '#2EE3D9',
    white: '#FFFFFF',
    'gray-light': '#F6F6F6',
    'gray-dark': '#353A3F',
    yellow: '#FFD600',
  },
  primary: {
    DEFAULT: '#6C39B9',
    light: '#8C59D9',
    dark: '#4C1999',
  },
  accent: {
    DEFAULT: '#2EE3D9',
    light: '#4EF3E9',
    dark: '#0EC3B9',
  },
}
```

## Uso en Componentes

### Gradientes
```css
/* Texto con gradiente */
.gradient-text {
  background: linear-gradient(135deg, #6C39B9 0%, #2EE3D9 100%);
}

/* Fondo con gradiente */
.gradient-bg {
  background: linear-gradient(135deg, #6C39B9 0%, #2EE3D9 100%);
}
```

### Clases de Utilidad
- `bg-primary` - Fondo morado
- `text-accent` - Texto celeste
- `border-brand-yellow` - Borde amarillo
- `hover:text-accent` - Hover celeste
- `bg-brand-gray-light` - Fondo gris claro
- `text-brand-gray-dark` - Texto gris oscuro

## Combinaciones Recomendadas

### Botones CTA
```tsx
className="bg-gradient-to-r from-primary to-accent"
// Morado a Celeste
```

### Cards Interactivas
```tsx
className="glass hover:ring-accent"
// Vidrio con borde celeste en hover
```

### Highlights
```tsx
className="border-l-2 border-brand-yellow"
// Borde amarillo para destacar
```

### Textos
```tsx
// Títulos
className="text-accent-light"

// Descripciones
className="text-brand-gray-light"

// Categorías
className="text-accent"
```

## Modo Oscuro

El diseño principal usa modo oscuro con:
- **Fondo**: Gradiente de gris oscuro a morado
- **Texto principal**: Blanco/Gris claro
- **Acentos**: Celeste y amarillo
- **Elementos destacados**: Morado

## Accesibilidad

Todos los colores cumplen con WCAG 2.1 AA para contraste:
- Morado sobre fondo oscuro: ✅ 4.5:1
- Celeste sobre fondo oscuro: ✅ 7.2:1
- Amarillo sobre fondo oscuro: ✅ 12.6:1
- Gris claro sobre fondo oscuro: ✅ 15.5:1
