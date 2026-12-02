# Burger App

Aplicación móvil híbrida tipo restaurante desarrollada con **Ionic 7** y **Angular 17** (componentes *standalone*). Permite iniciar sesión (simulado), explorar un catálogo de hamburguesas y bebidas, filtrar productos, ver su detalle, agregarlos al carrito y enviar un pedido simulado con pantalla de confirmación. Se publica como **Progressive Web App (PWA)**.

## Funcionalidades

- Pantalla de bienvenida e inicio de sesión (o acceso como invitado).
- Catálogo con búsqueda por nombre y filtro por categoría (hamburguesas, bebidas, extras).
- Detalle de producto con selector de cantidad.
- Carrito con contador y total actualizados en tiempo real (Angular Signals), persistencia en `localStorage`, ajuste de cantidades y eliminación por deslizamiento.
- Envío simulado del pedido (latencia de 1.5 s), alerta de confirmación, *loading*, *toasts* y notificación del navegador.
- Rutas protegidas con *guard* de autenticación.
- PWA: manifiesto, íconos y *service worker* (`@angular/service-worker`).

## Tecnologías

Ionic 7, Angular 17, TypeScript, RxJS, Ionicons, SCSS, Angular Service Worker.

## Estructura

```
src/
├── app/
│   ├── guards/auth.guard.ts
│   ├── models/product.ts
│   ├── pages/            (welcome, login, catalog, product-detail, cart, confirmation)
│   ├── services/         (product, cart, auth, order)
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/data/products.json   (datos simulados)
├── assets/icons/               (íconos PWA)
├── manifest.webmanifest
└── theme/variables.scss
ngsw-config.json                (configuración del service worker)
```

## Instalación y ejecución

Requisitos: Node.js 18.19 o superior y npm.

```bash
git clone https://github.com/<usuario>/burger-app.git
cd burger-app
npm install
npm install -g @ionic/cli      # opcional, para usar "ionic serve"
ionic serve                    # o bien: npm start
```

La aplicación se abre en `http://localhost:4200` (o 8100 con Ionic). Para verla como móvil, use las herramientas de desarrollador del navegador (modo dispositivo).

## Compilar y publicar como PWA

```bash
npm run build                  # genera www/browser con el service worker
npx http-server www/browser -p 8080   # prueba local de la PWA
```

Publicación sugerida (cualquiera funciona):

- **Netlify / Vercel:** carpeta de publicación `www/browser`, comando `npm run build`.
- **Firebase Hosting:** `firebase init hosting` (directorio público `www/browser`, configurar como SPA) y `firebase deploy`.
- **GitHub Pages:** `npx ng build --base-href /burger-app/` y publicar `www/browser` con `npx angular-cli-ghpages --dir=www/browser`.

El *service worker* solo se activa en compilación de producción y bajo HTTPS (o `localhost`). Desde el navegador móvil, elija "Agregar a pantalla de inicio" para instalarla.

## Capturas de pantalla

(Agregar capturas en `docs/` y referenciarlas aquí.)

## Créditos

Proyecto de la materia Programación de Dispositivos Móviles, Facultad de Ciencias de la Computación, BUAP.
