
import { Link } from "@inertiajs/react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-bold text-gray-900">My App</h1>

          <Link
            href="/logout"
            method="post"
            as="button"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Logout
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! What would you like to manage?
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/users"
            className="rounded-xl border border-gray-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-sm"
          >
            <h3 className="font-semibold text-gray-900">Users</h3>
            <p className="mt-2 text-sm text-gray-500">
              View and manage registered users.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-indigo-600">
              View users →
            </span>
          </Link>

          <Link
            href="/todos"
            className="rounded-xl border border-gray-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-sm"
          >
            <h3 className="font-semibold text-gray-900">Todos</h3>
            <p className="mt-2 text-sm text-gray-500">
              View and manage your tasks.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-indigo-600">
              View todos →
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
