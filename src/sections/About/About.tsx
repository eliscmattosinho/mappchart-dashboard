import Footer from "@sections/Footer/Footer";
import "./About.css";
import Logo from "/logo.png";

export default function About() {
    return (
        <div className="about-section relative flex flex-col gap-10 justify-center items-center pt-15 text-left overflow-hidden">
            <header className="flex flex-col items-center gap-4">
                <figure className="maboo-wrapper p-3 rounded-2xl shadow-lg">
                    <img
                        src={Logo}
                        alt="Logo MappChart"
                        width={150}
                        className="maboo-icon"
                    />
                </figure>
                <div className="text-center">
                    <p className="about-subtitle font-mono text-purple-200 opacity-60">
                        Sobre o projeto
                    </p>
                </div>
            </header>

            <div className="bottom-sheet glass-card max-w-9/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-[10px] pb-10">
                <article className="flex flex-col gap-6 text-justify text-white">
                    <p className="indent-5 leading-relaxed opacity-90">
                        O MappChat é uma aplicação web que gera gráficos e insights de
                        leitura extraídos do arquivo .csv exportado pelo Maratona.app. Esta
                        aplicação ajuda a analisar a evolução e o ritmo de leitura ao
                        decorrer do tempo, além de análise de obras e autores consumidos.
                    </p>
                    <p className="indent-5 leading-relaxed opacity-90">
                        O Maratona.app se caracteriza por ser uma solução que trata cada
                        obra como uma experiênca única, diminuindo a utilização de métricas
                        para dar espaço ao sentir do usuário final em relação à leitura
                        escolhida. O hábito de leitura passa a ser mais sobre feeling do que
                        sobre uma rotina estabelecida.
                    </p>
                    <p className="indent-5 leading-relaxed opacity-90">
                        Embora a solução seja excelente em termos de se conectar e viver a
                        leitura em si, trazendo foco as percepções pessoais e uma avaliação
                        final que seja fidedigna da obra. Ao olhar para usuários que ainda
                        estão construindo o hábito de leitura, essa solução pode não ser a
                        ideal em termos de motivação e atração do foco no contexto altamente
                        digital em que vivemos hoje em dia —, onde é fácil se perder em meio
                        a tantas opções, falta de direcionamento e acompanhamento de
                        evolução.
                    </p>
                    <p className="indent-5 leading-relaxed opacity-90">
                        O MappChat surge como uma ferramenta auxiliar do Maratona.app, ele
                        coleta seu objetivo, seus dados e garante privacidade total com
                        processamento inteiramente client-side. Oferecendo ao final gráficos
                        de evolução, preferências e insights de consumo, além de badges
                        conforme as conquistas são realizadas.
                    </p>
                </article>
            </div>

            <Footer />
        </div>
    );
}
