import Logo from "/logo.png";

export default function Header() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl flex justify-between items-center shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
      <figure>
        <a
          href="/"
          aria-label="Recarregar página inicial"
          className="hover:opacity-80 transition-opacity"
        >
          <img src={Logo} width="140" height="auto" alt="MappChart" />
        </a>
      </figure>

      <a
        href="https://maratona.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="philosopher-regular text-sm flex items-center bg-white/10 border border-white/20 rounded-full px-5 py-2 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 ease-in-out"
      >
        Maratona.app
      </a>
    </header>
  );
}
