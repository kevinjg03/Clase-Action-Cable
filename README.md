# CableForum

Proyecto base para la clase de Action Cable con Rails, Vite, Inertia, React, TSX y Tailwind.

La app ya incluye un foro simple estilo Reddit:

- Lista de posts.
- Detalle de un post.
- Formulario para crear posts.
- Validaciones en Rails.
- UI en React/TSX con Inertia.
- Estilos con Tailwind.
- Datos iniciales con `db/seeds.rb`.

El chat en vivo queda como laboratorio para estudiantes. La guia esta en:

```bash
docs/laboratorio-action-cable.md
```

## Instalacion

```bash
bundle install
yarn install
ruby bin/rails db:prepare
ruby bin/rails db:seed
```

## Ejecutar en desarrollo

Usar dos terminales:

Terminal 1:

```bash
ruby bin/rails server
```

Terminal 2:

```bash
yarn dev:vite
```

Luego abrir:

```bash
http://localhost:3000
```

## Verificacion

```bash
ruby bin/rails test
yarn typecheck
yarn build
ruby bin/rails tailwindcss:build
```

## Flujo sugerido para la clase

1. Recorrer modelo, migracion y seed de `Post`.
2. Revisar rutas REST en `config/routes.rb`.
3. Explicar `PostsController` y el `render inertia`.
4. Leer `app/frontend/entrypoints/application.tsx`.
5. Revisar `Posts/Index.tsx` y el formulario con `useForm`.
6. Crear un post desde el navegador.
7. Abrir `docs/laboratorio-action-cable.md`.
8. Implementar el chat en vivo como laboratorio.
