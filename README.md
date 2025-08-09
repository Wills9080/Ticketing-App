# Ticketing App — CPAN 212 Lab 5

A small ticketing demo app built with Next.js, Tailwind CSS

## Features
- Create tickets (stored in browser memory)
- View ticket list
- Simple styling with Tailwind CSS

What I Learned

Next.js Fundamentals
   Used the App Router for file-based routing (app/tickets/new/page.js)

   Implemented client-side navigation with useRouter

   Created API route handlers (though used localStorage instead of a full backend)

State Management
    Managed form state with React hooks (useState, useEffect)

     Persisted data using localStorage (simulating a database)

UI Development
     Styled components with Tailwind CSS utility classes

      Built responsive layouts without external CSS



Similarities to Our Course (MERN Stack)
Concept	 MERN Implementation =	 Next.js Implementation
Routing	 Express.js routes =	Next.js App Router
State	 React Context/Redux =	React hooks
Styling	 CSS/SASS =	Tailwind CSS
Data Fetching	REST API calls = localStorage (client-side)


Next.js simplifies full-stack development with integrated routing

Client-side state management follows the same patterns as React in MERN

Tradeoffs: Used localStorage instead of MongoDB for simplicity
