import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="container mx-auto py-8">
        <h1 className="text-3xl font-bold text-center mb-8">Ticketing App</h1>
        <div className="text-center">
          <Link 
            href="/tickets/new" 
            className="bg-blue-500 text-white px-6 py-3 rounded-lg inline-block hover:bg-blue-600 transition"
          >
            Create New Ticket
          </Link>
        </div>
      </main>
    </div>
  );
}