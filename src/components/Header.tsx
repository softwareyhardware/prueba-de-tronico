import { Link } from "@tanstack/react-router";

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-[image:var(--gradient-brand)] flex items-center justify-center font-black text-primary-foreground shadow-[var(--shadow-glow)]">
            T
          </div>
          <span className="font-black text-lg tracking-widest">TRONICO</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#productos" className="hover:text-accent transition-colors">Productos</a>
          <a href="#porque" className="hover:text-accent transition-colors">¿Por qué?</a>
          <a href="#comprar" className="hover:text-accent transition-colors">Cómo comprar</a>
          <a href="#galeria" className="hover:text-accent transition-colors">Galería</a>
          <a href="#contacto" className="hover:text-accent transition-colors">Contacto</a>
        </nav>
        <a
          href="#contacto"
          className="px-4 py-2 rounded-lg bg-[image:var(--gradient-brand)] text-primary-foreground text-sm font-semibold shadow-[var(--shadow-glow)] hover:opacity-90 transition"
        >
          Comprar
        </a>
      </div>
    </header>
  );
}
