import { useParams, Link, Navigate } from "react-router-dom";
import ReadmeConteudo from "../../components/readme/readme";
import { useProjetos } from "../../contexts/ProjetosContext";

function formatarData(dataISO) {
    if (!dataISO) return "";
    return new Date(dataISO).toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function DetalhePagina() {
    const { id } = useParams();
    const { projetos, carregando, erro } = useProjetos();

    if (carregando) {
        return (
            <section className="mx-auto max-w-4xl px-6 py-24 flex justify-center items-center">
                <div
                    role="status"
                    aria-label="Carregando"
                    className="w-8 h-8 rounded-full border-2 border-white/15 border-t-white animate-spin"
                />
            </section>
        );
    }

    if (erro || !projetos) {
        return (
            <section className="mx-auto max-w-4xl px-6 py-24 text-center">
                <p className="text-sm text-neutral-400">
                    Não foi possível carregar as informações.
                </p>
            </section>
        );
    }

    const projeto = projetos.find((p) => p.id.toString() === id?.toString());

    if (!projeto) {
        return <Navigate to="/projetos" replace />;
    }

    const ownerLogin = typeof projeto.owner === "string" ? projeto.owner : projeto.owner?.login || "";
    const ownerAvatar = projeto.avatar_url || projeto.owner?.avatar_url;
    const repoUrl = projeto.html_url || (ownerLogin && projeto.name ? `https://github.com/${ownerLogin}/${projeto.name}` : null);
    const topicos = projeto.topics || projeto.topicos || [];
    const imagemCapa = projeto.imagens?.[0] ?? projeto.images?.[0];

    const dataCriacao = projeto.created_at
        ? formatarData(projeto.created_at)
        : projeto.data?.mes && projeto.data?.ano
            ? `${projeto.data.mes}/${projeto.data.ano}`
            : "";

    const dataAtualizacao = projeto.pushed_at
        ? `Atualizado em ${formatarData(projeto.pushed_at)}`
        : projeto.atualizado;

    return (
        <article className="mx-auto max-w-4xl px-6 py-10 space-y-10">
            {/* Cabeçalho editorial */}
            <header className="space-y-6 pb-8 border-b border-white/10">
                <Link to="/projetos" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors group" >
                    <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    <span>Voltar para projetos</span>
                </Link>

                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        {projeto.language && (
                            <span className="font-bold uppercase tracking-wider text-neutral-200">
                                {projeto.language}
                            </span>
                        )}

                        {projeto.language && dataCriacao && (
                            <span className="text-neutral-600">•</span>
                        )}

                        {dataCriacao && (
                            <span className="font-medium text-neutral-400">
                                Criado em {dataCriacao}
                            </span>
                        )}

                        {dataAtualizacao && (
                            <>
                                <span className="text-neutral-600">•</span>
                                <span className="text-neutral-500">{dataAtualizacao}</span>
                            </>
                        )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight capitalize text-white leading-tight">
                        {projeto.name?.replace(/-/g, " ")}
                    </h1>

                    {projeto.description && (
                        <p className="max-w-3xl text-base text-neutral-400 leading-relaxed">
                            {projeto.description}
                        </p>
                    )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    {ownerLogin && (
                        <div className="flex items-center gap-2.5">
                            {ownerAvatar && (
                                <img loading="lazy" className="w-7 h-7 rounded-full object-cover" src={ownerAvatar} alt={ownerLogin} />
                            )}

                            <span className="text-sm font-medium text-neutral-300 capitalize">
                                {ownerLogin.replace(/-/g, " ")}
                            </span>
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5">
                        {projeto.homepage && (
                            <a href={projeto.homepage} target="_blank" rel="noopener noreferrer" title="Visitar o site" className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                                <span>Site</span>
                            </a>
                        )}

                        {repoUrl && (
                            <a href={repoUrl} target="_blank" rel="noopener noreferrer" title="Link do repositório" className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[#121212] text-neutral-200 border border-[#262626] hover:border-[#404040] hover:text-white text-sm font-medium transition-colors" >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                </svg>
                                <span>GitHub</span>
                            </a>
                        )}

                        {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
                            <button type="button" title="Compartilhar projeto" onClick={() => {
                                navigator.share({
                                    title: projeto.name?.replace(/-/g, " "),
                                    url: window.location.href,
                                }).catch(() => { });
                            }} className="inline-flex cursor-pointer items-center gap-2 h-9 px-3.5 rounded-md bg-[#121212] text-neutral-300 border border-[#262626] hover:border-[#404040] hover:text-white text-sm font-medium transition-colors"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="18" cy="5" r="3" />
                                    <circle cx="6" cy="12" r="3" />
                                    <circle cx="18" cy="19" r="3" />
                                    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
                                </svg>
                                <span>Compartilhar</span>
                            </button>
                        )}

                        {repoUrl && (
                            <a href={`${repoUrl}/issues/new`} target="_blank" rel="noopener noreferrer" title="Reportar bug ou sugestão" className="inline-flex items-center gap-2 h-9 px-3.5 rounded-md bg-[#121212] text-neutral-400 border border-[#262626] hover:border-[#404040] hover:text-white text-sm font-medium transition-colors">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                </svg>
                                <span>Reportar</span>
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {projeto.readme && (
                <section>
                    <ReadmeConteudo markdown={projeto.readme} />
                </section>
            )}

            {topicos.length > 0 && (
                <footer className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-2">
                    {topicos.map((topico) => (
                        <span key={topico} className="text-xs font-medium px-3 py-1 bg-[#121212] text-neutral-400 border border-[#262626] rounded">
                            {topico}
                        </span>
                    ))}
                </footer>
            )}
        </article>
    );
}