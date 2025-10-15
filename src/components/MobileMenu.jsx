import { useEffect } from 'react';

function MobileMenu({ menuOpen, setMenuOpen }) {
    return (
        <div
            className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-evenly transition-all duration-300 ease-in-out ${
                menuOpen ? 'h-screen opacity-100 pointer-events-auto' : 'h-0 opacity-0 pointer-events-none'
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            aria-hidden={!menuOpen}
        >
            <h2 id="mobile-menu-title" className="sr-only">Menu Navigasi</h2>
            
            <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer focus:ring-2 focus:ring-blue-500 rounded-full p-1"
                aria-label="Tutup menu navigasi"
            >
                &times;
            </button>

            <a
                href="#home"
                className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                onClick={() => setMenuOpen(false)}
                aria-label="Ke bagian Beranda"
            >
                Beranda
            </a>
            <a
                href="#about"
                className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                onClick={() => setMenuOpen(false)}
                aria-label="Ke bagian Tentang Saya"
            >
                Tentang Saya
            </a>
            <a
                href="#projects"
                className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                onClick={() => setMenuOpen(false)}
                aria-label="Ke bagian Proyek"
            >
                Proyek
            </a>

            <a
                href="https://tio-pratomo.github.io/"
                className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                onClick={() => setMenuOpen(false)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lihat Catatan Saya - buka di tab baru"
            >
                Catatan Saya
            </a>

            <a
                href="#contact"
                className={`text-2xl font-semibold text-white my-4 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                onClick={() => setMenuOpen(false)}
                aria-label="Ke bagian Kontak"
            >
                Kontak
            </a>
        </div>
    );
}

export default MobileMenu;
