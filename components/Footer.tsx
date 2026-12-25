export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Bechedaw. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.6L6.4 22H3.3l7.3-8.3L1.2 2h6.4l4.4 6L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
