'use client';
import { useEffect, useState } from 'react';

export default function Tickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    setTickets(storedTickets);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Tickets</h1>
        
        {tickets.length === 0 ? (
          <div className="bg-white p-4 rounded shadow">
            <p>No tickets found. Create one first!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div 
                key={ticket.id} 
                className="bg-white p-4 rounded shadow"
              >
                <div className="flex justify-between">
                  <h3 className="font-medium">{ticket.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded ${
                    ticket.priority === 'High' ? 'bg-red-100 text-red-800' :
                    ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {ticket.priority}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">{ticket.description}</p>
                <p className="text-gray-400 text-sm mt-2">
                  Created: {new Date(ticket.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}