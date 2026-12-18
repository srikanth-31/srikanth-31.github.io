import { ChevronRight } from 'lucide-react';

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="text-lg font-semibold text-muted">404</p>
        <h1 className="display mt-2 text-5xl sm:text-7xl">This page can’t be found.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">The link may be broken, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a href="/" className="btn-primary">
            Go to home page
          </a>
          <button type="button" onClick={() => window.history.back()} className="link text-[17px]">
            Go back <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}
