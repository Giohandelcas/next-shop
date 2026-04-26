# ShopNext

Una tienda online completa construida con Next.js App Router. Incluye catálogo de productos, carrito persistente, checkout, y panel de administración — todo lo que tiene un e-commerce real.

## Funcionalidades

- **Inicio** — productos destacados
- **Catálogo** — filtros por categoría y precio
- **Detalle de producto** — página individual por producto
- **Carrito** — persistente entre sesiones
- **Checkout** — formulario con validación
- **Panel admin** — visualización de órdenes (requiere login)

## Stack

| Tecnología | Uso |
| --- | --- |
| Next.js 16 App Router | Base del proyecto |
| Zustand | Estado global del carrito |
| Prisma + SQLite | Base de datos para órdenes |
| NextAuth.js | Autenticación del panel admin |
| Zod | Validación de formularios |
| Tailwind CSS | Estilos |
| TypeScript | Tipado estático |

## Instalación

```bash
npm install
```

Copia el archivo de variables de entorno y completa los valores:

```bash
cp .env.example .env
```

Inicializa la base de datos:

```bash
npx prisma migrate dev
```

Levanta el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Linter
```

## Estructura del proyecto

```text
app/
├── (shop)/          # Rutas públicas de la tienda
│   ├── page.tsx         # Inicio
│   ├── catalog/         # Catálogo con filtros
│   └── products/[id]/   # Detalle de producto
├── cart/            # Carrito de compras
├── checkout/        # Formulario de checkout
├── admin/           # Panel de administración (protegido)
└── api/             # API routes
prisma/
└── schema.prisma    # Esquema de la base de datos
```

## Variables de entorno

```env
# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# Admin
ADMIN_EMAIL=
ADMIN_PASSWORD=
```
