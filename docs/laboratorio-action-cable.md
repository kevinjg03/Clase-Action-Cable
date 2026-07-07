# Laboratorio: chat en vivo con Action Cable

## Objetivo

Agregar un chat en vivo a CableForum para que dos navegadores abiertos reciban los mismos mensajes sin refrescar la pagina.

## Punto de partida

La app ya tiene:

- Rails 8 con SQLite.
- Vite + Inertia + React + TSX.
- Tailwind.
- Modelo `Post`.
- Pantallas `Posts/Index` y `Posts/Show`.

El laboratorio consiste en agregar la parte realtime.

## Paso 1: instalar el cliente de Action Cable

```bash
yarn add @rails/actioncable
```

## Paso 2: crear el modelo de mensajes

```bash
ruby bin/rails generate model Message author_name:string body:text
ruby bin/rails db:migrate
```

Validaciones sugeridas:

```ruby
class Message < ApplicationRecord
  validates :author_name, presence: true, length: { maximum: 60 }
  validates :body, presence: true, length: { maximum: 500 }
end
```

## Paso 3: crear el canal

```bash
ruby bin/rails generate channel Chat
```

Implementar:

```ruby
class ChatChannel < ApplicationCable::Channel
  def subscribed
    stream_from "chat"
  end
end
```

## Paso 4: crear el controlador de mensajes

Rutas:

```ruby
resources :messages, only: [:index, :create]
```

Acciones esperadas:

- `index`: devolver los ultimos 50 mensajes como JSON.
- `create`: crear el mensaje y transmitirlo con `ActionCable.server.broadcast`.

## Paso 5: conectar React al canal

Crear:

```tsx
// app/frontend/lib/cable.ts
import { createConsumer } from "@rails/actioncable";

export const cable = createConsumer("/cable");
```

Luego construir un componente `ChatBox.tsx` que:

- Cargue mensajes iniciales con `fetch("/messages")`.
- Se suscriba a `ChatChannel`.
- Agregue mensajes recibidos al estado.
- Envie mensajes con `fetch("/messages", { method: "POST" })`.

## Paso 6: integrar el componente

Agregar `ChatBox` en `Posts/Index.tsx`, preferiblemente en el panel derecho debajo del formulario.

## Prueba final

1. Abrir `http://localhost:3000` en dos ventanas.
2. Escribir un mensaje en una ventana.
3. Confirmar que aparece en ambas sin refrescar.

## Retos extra

- Mostrar hora del mensaje.
- Deshabilitar envio si el mensaje esta vacio.
- Guardar el nombre del usuario en `localStorage`.
- Convertir el chat global en comentarios en vivo por post.
