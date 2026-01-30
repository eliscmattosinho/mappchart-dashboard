import "./Footer.css";

export default function Footer() {
    return (
        <footer className="w-full flex flex-col justify-between items-center philosopher-bold flex-1 flex-nowrap gap-6 text-white text-center px-10 pb-10">
            <div className="badge">
                <p>Project 2 (Tool) - MappChart</p>
            </div>

            <a className="btn badge portfolio-link" href="https://github.com/eliscmattosinho" target="_blank"
            rel="noopener noreferrer">Know me here 🧡</a>

            <div className="badge">
                <p>© 2025 - Elis Mattosinho</p>
            </div>
        </footer>
    );
}