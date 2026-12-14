import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const Navbar = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShow(y < 80 || y < lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-3 z-40 px-4 transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-24"
      }`}
    >
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border-2 border-border bg-background px-5  sm:px-6">
        <Link
          to="/"
          aria-label="Margin home"
          className="font-display text-3xl leading-none transition-colors hover:text-primary"
        >
          Margin
        </Link>

        <Link
          to="/create"
          className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-border bg-accent-light px-4 text-sm font-bold text-text transition duration-200 ease-in-out hover:scale-105 hover:bg-accent"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create
        </Link>
      </header>
    </div>
  );
};

export default Navbar;
