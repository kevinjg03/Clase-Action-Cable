# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
Post.find_or_create_by!(title: "Bienvenidos a CableForum") do |post|
  post.author_name = "Profe"
  post.body = "Este es el punto de partida del foro. Hoy vamos a entender Rails + Inertia + React antes de sumar Action Cable."
end

Post.find_or_create_by!(title: "Pregunta para el laboratorio") do |post|
  post.author_name = "Ana"
  post.body = "Como podriamos hacer que varios navegadores reciban el mismo mensaje sin refrescar la pagina?"
end

Post.find_or_create_by!(title: "Idea de mejora") do |post|
  post.author_name = "Luis"
  post.body = "Despues del chat global, podriamos crear comentarios en vivo por cada post."
end
