import { Outlet, Link, NavLink } from "react-router";

export function Root() {
  const nav = ({ isActive }: { isActive: boolean }) =>
    `hover:opacity-60 transition-opacity ${isActive ? "underline underline-offset-4" : ""}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-8 py-5 border-b border-border">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <Link to="/" className="tracking-tight text-lg font-medium">
            Min Jeong Park
          </Link>
          <nav className="flex gap-8">
            <NavLink to="/" end className={nav}>
              Work
            </NavLink>
            <NavLink to="/about" className={nav}>
              About
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="px-8 py-6 border-t border-border">
        <div className="max-w-[1600px] mx-auto flex flex-wrap justify-between gap-4 text-muted-foreground">
          <p>© 2026 Min Jeong Park</p>
          <a href="mailto:park9@alumni.cooper.edu" className="hover:text-foreground">
            park9@alumni.cooper.edu
          </a>
        </div>
      </footer>
    </div>
  );
}
