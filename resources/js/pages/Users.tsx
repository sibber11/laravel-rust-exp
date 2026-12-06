
import { Form } from "@inertiajs/react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Users({ users }: { users: User[] }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <span className="text-lg font-bold text-gray-900">My App</span>

          <Form action="/logout" method="post">
            <button
              type="submit"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Logout
            </button>
          </Form>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="mt-1 text-sm text-gray-500">
            {users.length} registered users
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          {users.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-4 px-5 py-4 transition hover:bg-gray-50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="font-medium text-gray-900">No users found</p>
              <p className="mt-1 text-sm text-gray-500">
                There are no registered users yet.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
