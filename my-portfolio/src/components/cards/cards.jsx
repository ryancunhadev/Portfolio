import { Link } from "react-router-dom";

function formatarDataEditorial(dataISO) {
    if (!dataISO) return "";
    return new Date(dataISO).toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric", });
}

export function CardProjeto({ repo }) {
    const imagemCapa = repo.imagens?.[0] ?? repo.images?.[0];

    return (
        <Link to={`/projetos/${repo.id}`} className="group flex flex-col h-full bg-[#0b0b0b] border border-[#222222] rounded-md overflow-hidden transition-colors duration-300">
            <div className="relative aspect-video w-full bg-[#121212] border-b border-[#222222] overflow-hidden">
                {imagemCapa ? (
                    <img src={imagemCapa} alt={`Capa do projeto ${repo.name}`} loading="lazy" fetchPriority="auto" className="w-full h-full object-cover object-center" />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-linear-to-br from-[#161616] to-[#0a0a0a] select-none">
                        <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-600 mb-2">
                            {repo.language || "Projeto"}
                        </span>
                        <span className="text-xl font-black uppercase tracking-tight text-neutral-800 text-center line-clamp-1">
                            {repo.name?.replace(/-/g, " ")}
                        </span>
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        {repo.language && (
                            <span className="font-bold uppercase tracking-wider text-neutral-200">
                                {repo.language}
                            </span>
                        )}

                        {repo.language && repo.created_at && (
                            <span className="text-neutral-600">•</span>
                        )}

                        {repo.created_at && (
                            <time className="font-medium text-neutral-500">
                                {formatarDataEditorial(repo.created_at)}
                            </time>
                        )}
                    </div>

                    <h3 className="text-xl md:text-[22px] font-bold text-white capitalize leading-snug tracking-tight group-hover:text-neutral-200 transition-colors line-clamp-2">
                        {repo.name?.replace(/-/g, " ")}
                    </h3>

                    <p className="text-sm text-neutral-400 leading-relaxed line-clamp-2 mt-0.5">
                        {repo.description || "Descrição indisponível."}
                    </p>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-[#1c1c1c]">
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                        <div className="flex items-center gap-2 min-w-0">
                            {repo.owner?.avatar_url && (
                                <img loading="lazy" className="w-5 h-5 rounded-full object-cover shrink-0" src={repo.owner.avatar_url} alt={repo.owner?.login || ""} />
                            )}

                            <span className="truncate font-semibold text-neutral-300 capitalize">
                                {repo.owner?.login?.replace(/-/g, " ")}
                            </span>
                        </div>

                        {repo.pushed_at && (
                            <span className="shrink-0 text-[11px] text-neutral-500">
                                Atualizado em {formatarDataEditorial(repo.pushed_at)}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}