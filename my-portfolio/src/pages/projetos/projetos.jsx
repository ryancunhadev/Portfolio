import { CardProjeto } from "../../components/cards/cards";
import { useProjetos } from "../../contexts/ProjetosContext";

export default function Projeto() {
    const { projetos } = useProjetos();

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