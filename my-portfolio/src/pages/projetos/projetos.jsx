import { CardProjeto } from "../../components/cards/cards";
import { useProjetos } from "../../contexts/ProjetosContext";

export default function Projeto() {
    const { projetos, carregando, erro } = useProjetos();

    if (carregando) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 flex justify-center items-center">
                <div role="status" aria-label="Carregando" className="w-8 h-8 rounded-full border-2 border-white/15 border-t-white animate-spin" />
            </section>
        )
    }

    if (erro || !projetos) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 text-center">
                <p className="text-sm text-neutral-400">
                    Não foi possível carregar as informações.
                </p>
            </section>
        );
    }

    return (
        <div className="m-4">
            <div className="overflow-hidden grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {projetos.map((repo, index) => (
                    <CardProjeto key={index} repo={repo} />
                ))}
            </div>
        </div>
    )
}