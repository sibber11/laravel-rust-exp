import { router } from "@inertiajs/react";

interface TodoInterface {
  id: number;
  title: string;
  body: string;
  is_published: string;
}

function Todo({ todo }: { todo: TodoInterface }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex-1">
        <div className="mb-2 flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-800">{todo.title}</h2>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              todo.is_published === "true"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {todo.is_published === "true" ? "Published" : "Draft"}
          </span>
        </div>

        <p className="mb-2 text-sm leading-relaxed text-gray-600">
          {todo.body}
        </p>

        <span className="text-xs text-gray-400">Todo ID: #{todo.id}</span>
      </div>

      <button
        onClick={() => router.delete("/todos/" + todo.id)}
        className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
      >
        Delete
      </button>
    </div>
  );
}

import { Form } from "@inertiajs/react";

function CreateTodo() {
  return (
    <div className="bg-gray-50 py-4">
      <div className="mx-auto">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Create New Todo
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Add a new task to your todo list.
            </p>
          </div>

          <Form action="/todos" method="post" resetOnSuccess>
            {({ errors, processing }) => (
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Todo Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter todo title..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />

                  {errors.title && (
                    <p className="mt-2 text-sm text-red-500">{errors.title}</p>
                  )}
                </div>

                {/* Body */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Description
                  </label>

                  <textarea
                    name="body"
                    rows={5}
                    placeholder="Write your todo description..."
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />

                  {errors.body && (
                    <p className="mt-2 text-sm text-red-500">{errors.body}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {processing ? "Publishing..." : "Publish Todo"}
                </button>
              </div>
            )}
          </Form>
        </div>
      </div>
    </div>
  );
}

export default function Todos({ todos }: { todos: TodoInterface[] }) {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Todos
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage your tasks in one place.
            </p>
          </div>

          <span className="rounded-lg bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            {todos.length} Tasks
          </span>
        </div>

        <CreateTodo />

        <div className="space-y-4">
          {todos.length > 0 ? (
            todos.map((todo) => <Todo key={todo.id} todo={todo} />)
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <p className="text-lg font-medium text-gray-700">
                No todos found
              </p>
              <p className="mt-2 text-sm text-gray-400">
                Your tasks will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
