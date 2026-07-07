import { Link } from "@inertiajs/react";

type Post = {
  id: number;
  author_name: string;
  title: string;
  body: string;
  created_at: string;
};

export default function Show({ post }: { post: Post }) {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:py-8">
      <article className="mx-auto max-w-3xl rounded-lg border border-zinc-800 bg-zinc-900 p-5">
        <Link href="/" className="text-sm font-medium text-orange-400 transition hover:text-orange-300">
          Volver al foro
        </Link>

        <header className="mt-5 border-b border-zinc-800 pb-5">
          <h1 className="text-3xl font-bold text-white">{post.title}</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Publicado por {post.author_name} - {post.created_at}
          </p>
        </header>

        <p className="mt-5 whitespace-pre-wrap text-base leading-7 text-zinc-200">{post.body}</p>

        <section className="mt-8 rounded-lg border border-dashed border-zinc-700 p-4">
          <h2 className="font-semibold text-white">Laboratorio pendiente</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            En clase los estudiantes agregaran el chat en vivo con Action Cable. Esta zona puede convertirse en mensajes,
            comentarios en tiempo real o un chat global.
          </p>
        </section>
      </article>
    </main>
  );
}
