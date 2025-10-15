import { useEffect } from "react";

function Navbar({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <nav 
      className="fixed top-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg"
      role="navigation"
      aria-label="Utama"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a 
            href="#home" 
            className="font-mono text-xl font-bold text-white"
            aria-label="Beranda Sulistio - Frontend Developer Portfolio"
          >
            Sulis<span className="text-blue-500">Tio</span>
          </a>

          <div
            className="w-7 h-5 relative cursor-pointer z-40 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            role="button"
            tabIndex="0"
          >
            <span className="sr-only">{menuOpen ? "Tutup menu" : "Buka menu"}</span>
            {menuOpen ? '✕' : '☰'}
          </div>

          <div className="hidden md:flex items-center space-x-8" role="menubar">
            <a
              href="#home"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Ke bagian Beranda"
            >
              Beranda
            </a>
            <a
              href="#about"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Ke bagian Tentang Saya"
            >
              Tentang saya
            </a>
            <a
              href="#projects"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Ke bagian Proyek"
            >
              Proyek
            </a>

            <a
              href="https://tio-pratomo.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Lihat Catatan Saya - buka di tab baru"
            >
              Catatan Saya
            </a>

            <a
              href="#contact"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Ke bagian Kontak"
            >
              Kontak
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
