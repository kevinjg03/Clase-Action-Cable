import { Link, useForm } from "@inertiajs/react";
import type React from "react";

type Post = {
  id: number;
  author_name: string;
  title: string;
  body: string;
  created_at: string;
};

type PostForm = {
  author_name: string;
  title: string;
  body: string;
};

export default function Index({ posts }: { posts: Post[] }) {
  const { data, setData, post, processing, errors, reset } = useForm<PostForm>({
    author_name: "",
    title: "",
    body: "",
  });

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    post("/posts", {
      onSuccess: () => reset(),
      preserveScroll: true,
    });
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:py-8">
        <section className="min-w-0">
          <header className="mb-6 border-b border-zinc-800 pb-5">
            <p className="text-sm font-medium uppercase tracking-wide text-orange-400">
              Clase Action Cable
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white">CableForum</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
              Un foro simple estilo Reddit. Esta base cubre posts; el chat en vivo queda como laboratorio con Action Cable.
            </p>
          </header>

          <div className="space-y-3">
            {posts.map((postItem) => (
              <article key={postItem.id} className="rounded-lg border border-zinc-800 bg-zinc-900">
                <Link href={`/posts/${postItem.id}`} className="block p-4 transition hover:bg-zinc-800/70">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-semibold text-white">{postItem.title}</h2>
                    <span className="text-xs text-zinc-500">{postItem.created_at}</span>
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-300">{postItem.body}</p>
                  <p className="mt-3 text-sm text-zinc-500">Publicado por {postItem.author_name}</p>
                </Link>
              </article>
            ))}

            {posts.length === 0 && (
              <div className="rounded-lg border border-dashed border-zinc-700 p-8 text-center text-zinc-400">
                Todavia no hay posts. Crea el primero desde el formulario.
              </div>
            )}
          </div>
        </section>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <form onSubmit={submit} className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            <h2 className="text-lg font-semibold text-white">Nuevo post</h2>

            <label className="mt-4 block text-sm font-medium text-zinc-300" htmlFor="author_name">
              Nombre
            </label>
            <input
              id="author_name"
              className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400"
              value={data.author_name}
              onChange={(event) => setData("author_name", event.target.value)}
            />
            {errors.author_name && <p className="mt-1 text-sm text-red-400">{errors.author_name}</p>}

            <label className="mt-4 block text-sm font-medium text-zinc-300" htmlFor="title">
              Titulo
            </label>
            <input
              id="title"
              className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400"
              value={data.title}
              onChange={(event) => setData("title", event.target.value)}
            />
            {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}

            <label className="mt-4 block text-sm font-medium text-zinc-300" htmlFor="body">
              Contenido
            </label>
            <textarea
              id="body"
              className="mt-1 min-h-32 w-full resize-y rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400"
              value={data.body}
              onChange={(event) => setData("body", event.target.value)}
            />
            {errors.body && <p className="mt-1 text-sm text-red-400">{errors.body}</p>}

            <button
              type="submit"
              disabled={processing}
              className="mt-4 w-full rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing ? "Publicando..." : "Publicar"}
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
