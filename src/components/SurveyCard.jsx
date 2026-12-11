import { Film } from "lucide-react";

export default function SurveyCard({ title, children }) {
  return (
    <main className="px-4 py-6">
      <section className="mx-auto w-full max-w-md overflow-hidden rounded-lg bg-white shadow-lg">
        <header className="flex items-center gap-3 bg-linear-to-r from-purple-700 to-indigo-600 px-6 py-5 text-white">
          <Film className="h-6 w-6" aria-hidden="true" />
          <h1 className="text-2xl font-bold">{title}</h1>
        </header>

        {children}
      </section>
    </main>
  );
}
