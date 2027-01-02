//* WILL BE REDESIGNED SOON :)

import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-4 bg-slate-800 text-white">
      <h1>ERROR 404: Not found</h1>

      <Link to="/" className="inline-block px-6 py-3 bg-white text-slate-800 rounded-sm hover:bg-slate-200 transition-colors" >
        Back to homepage
      </Link>
    </main>
  );
}