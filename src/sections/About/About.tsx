import Logo from "/logo.png";
import "./About.css";

import Footer from "@sections/Footer/Footer";

export default function About() {
    return (
        <div className="relative flex flex-col gap-10 justify-center items-center  bg-linear-to-b from-[#2E204C] to-[#432F69] pt-10 text-left">
            <figure className="flex justify-center items-center p-2 about-logo">
                <img src={Logo} className="w-full" alt="Nome da marca: MappChart"></img>
            </figure>

            <div className="bottom-sheet max-w-9/10 bg-linear-to-b from-[#553C84] to-[#2E204C] p-6 shadow-[16px_16px_16px_rgba(0,0,0,0.25)] rounded-[10px] pb-10">
                <article className="flex flex-col gap-6 text-justify text-white">
                    <h2 className="title w-full philosopher-bold mt-3">Sobre</h2>
                    <p className="indent-5">
                        O MappChat é uma aplicação web que gera gráficos e insights de
                        leitura extraídos do arquivo .csv exportado pelo Maratona.app. Esta
                        aplicação ajuda a analisar a evolução e o ritmo de leitura ao
                        decorrer do tempo, além de análise de obras e autores consumidos.
                    </p>
                    <p className="indent-5">
                        O Maratona.app se caracteriza por ser uma solução que trata cada
                        obra como uma experiência única, diminuindo a utilização de métricas
                        para dar espaço ao sentir do usuário final em relação à leitura
                        escolhida. O hábito de leitura passa a ser mais sobre feeling do que
                        sobre uma rotina estabelecida.
                    </p>
                    <p className="indent-5">
                        Embora a solução seja excelente em termos de se conectar e viver a
                        leitura em si, trazendo foco as percepções pessoais e uma avaliação
                        final que seja fidedigna da obra. Ao olhar para usuários que ainda
                        estão construindo o hábito de leitura, essa solução pode não ser a
                        ideal em termos de motivação e atração do foco no contexto altamente
                        digital em que vivemos hoje em dia —, onde é fácil se perder em meio
                        a tantas opções, falta de direcionamento e acompanhamento de
                        evolução.
                    </p>
                    <p className="indent-5">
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
