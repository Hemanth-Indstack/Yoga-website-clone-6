import { useState } from "react";

const links = [
  { id: "hero", label: "Home" },
  { id: "schedule", label: "Schedule" },
  { id: "classes", label: "Classes" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <img
          src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?auto=format&fit=crop&w=80&q=80"
          className="w-10 h-10 rounded-full"
        />

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="hover:text-primary"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(true)}>
          ☰
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/70 z-50">
          <div className="absolute right-0 top-0 h-full w-64 bg-white p-8">
            <button className="mb-6" onClick={() => setOpen(false)}>
              ✕
            </button>
            <ul className="space-y-6 text-center">
              {links.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-lg"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
