export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center bg-white p-10 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold mb-4">Welcome to Next.js!</h1>
        <p className="text-gray-600 mb-6">
          Your project is running. You can now edit <span className="font-mono bg-gray-200 px-1 rounded">app/page.tsx</span>.
        </p>

        <a
          href="/dashboard"
          className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700"
        >
          Go to Dashboard
        </a>
      </div>
    </main>
  );
}
