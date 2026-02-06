import Logo from "/logo.png";

export default function Header() {
    return (
        <header className="bg-[rgb(46,32,76,0.85)] px-3 py-2 flex justify-between absolute top-0 w-full items-center">
            <figure>
                <a href="/" aria-label="Recarregar página inicial">
                    <img src={Logo} width="160" height="auto" alt="Nome da marca: MappChart" />
                </a>
            </figure>

            <a
                href="https://maratona.app/"
                target="_blank"
                rel="noopener noreferrer"
                className=" philosopher-regular flex items-center border border-white rounded-md px-3 py-1 text-white hover:scale-105 hover:shadow-lg duration-300 ease-in-out"
            >
                Maratona.app
            </a>
        </header>
    );
}
