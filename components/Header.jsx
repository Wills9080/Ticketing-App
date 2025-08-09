import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            TicketApp
          </Link>
          <div className="space-x-4">
            <Link href="/tickets" className="text-gray-600 hover:text-blue-600">
              View Tickets
            </Link>
            <Link href="/tickets/new" className="text-gray-600 hover:text-blue-600">
              New Ticket
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}