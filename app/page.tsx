import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: todos, error } = await supabase.from("todos").select();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <h1 className="text-xl font-bold tracking-tight text-emerald-400">
            Supabase Todos
          </h1>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            Next.js App Router
          </span>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm">
            Note: {error.message}
          </div>
        )}

        <ul className="space-y-2">
          {todos && todos.length > 0 ? (
            todos.map((todo) => (
              <li
                key={todo.id}
                className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50 flex items-center justify-between text-sm"
              >
                <span>{todo.name ?? JSON.stringify(todo)}</span>
              </li>
            ))
          ) : (
            <li className="text-slate-400 text-sm italic py-4 text-center">
              No todos found or table has not been populated yet.
            </li>
          )}
        </ul>
      </div>
    </main>
  );
}
