// src/app/page.tsx
import { getBackendData } from './actions';

export default async function Home() {
  // Fetch the data securely from our backend function
  const data = await getBackendData();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-zinc-950 text-white">
      <h1 className="text-4xl font-bold mb-4">My Full-Stack App</h1>
      <div className="p-6 bg-zinc-900 rounded-lg border border-zinc-800">
        <p className="text-green-400">Backend says: {data.message}</p>
      </div>
    </main>
  );
}