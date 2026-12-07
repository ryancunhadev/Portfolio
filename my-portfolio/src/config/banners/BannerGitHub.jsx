import { useProjetos } from "../../contexts/ProjetosContext";
import { Link } from "react-router-dom";

function formatarData(dataISO) {
    if (!dataISO) return "";
    return new Date(dataISO).toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function BannerGithub() {
    const { projetos, carregando, erro } = useProjetos();

    if (carregando) {
        return (
            <div className="w-full h-100 rounded-md bg-[#0b0b0b] border border-[#222222] animate-pulse" />
        );
    }

    if (!projetos || erro || projetos.length === 0) return null;

    const projeto = projetos[0];
    const imagemCapa = projeto.imagens?.[0] ?? projeto.images?.[0];
    const dataExibicao = projeto.pushed_at ? `Atualizado em ${formatarData(projeto.pushed_at)}` : projeto.atualizado || formatarData(projeto.created_at);

    return (
        <div className="group w-full h-100 flex flex-col md:flex-row rounded-md overflow-hidden bg-[#0b0b0b] border border-[#222222] transition-colors duration-300">
            <div className="flex-1 min-w-0 p-6 md:p-10 flex flex-col justify-between">
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 border-b border-[#1c1c1c] pb-3.5 text-xs">
                        <span className="inline-flex items-center gap-2 font-mono font-bold uppercase tracking-widest text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Projeto em Destaque
                        </span>

                        {dataExibicao && (
                            <span className="font-medium text-neutral-500 truncate">
                                {dataExibicao}
                            </span>
                        )}
                    </div>

                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight uppercase mt-1 truncate">
                        {projeto.name?.replace(/-/g, " ")}
                    </h2>

                    <p className="text-neutral-400 text-sm md:text-base leading-relaxed line-clamp-2 max-w-2xl">
                        {projeto.description || "Acesse o código fonte completo e a documentação."}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-3">
                    <Link to={`/projetos/${projeto.id}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-black font-extrabold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors" >
                        <span>Acessar Projeto</span>
                        <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>

                    {projeto.topics?.length > 0 && (
                        <div className="hidden sm:flex items-center gap-1.5">
                            {projeto.topics.slice(0, 2).map((topic) => (
                                <span key={topic} className="text-[11px] font-medium px-2.5 py-1 bg-[#141414] text-neutral-400 border border-[#242424] rounded">
                                    {topic}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="relative md:w-[38%] shrink-0 bg-[#111111] border-t md:border-t-0 md:border-l border-[#222222] p-6 md:p-8 flex flex-col items-center justify-center overflow-hidden">
                {imagemCapa && (
                    <>
                        <img src={imagemCapa} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-center opacity-25 group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/60 to-transparent" />
                    </>
                )}

                <div className="relative z-10 text-center flex flex-col items-center justify-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-[0.25em]">
                        Tecnologia
                    </span>
                    <span className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                        {projeto.language || "Code"}
                    </span>
                    <div className="w-10 h-1 rounded-full bg-amber-400 mt-3" />
                </div>
            </div>
        </div>
    );
}