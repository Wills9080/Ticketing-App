'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function NewTicket() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Low');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    const tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    tickets.push({
      title,
      description,
      priority,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('tickets', JSON.stringify(tickets));
    router.push('/tickets');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Create New Ticket</h2>
        
        <div className="mb-4">
          <label className="block mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded"
            rows="4"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
        >
          Submit Ticket
        </button>
      </form>
    </div>
  );
}