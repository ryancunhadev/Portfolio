import { useProjetos } from "../../contexts/ProjetosContext";
import ReadmeConteudo from "../../components/readme/readme";

export default function Sobre() {
    const { sobre, carregando, erro } = useProjetos();

    if (carregando) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 flex justify-center items-center">
                <div role="status" aria-label="Carregando" className="w-8 h-8 rounded-full border-2 border-white/15 border-t-white animate-spin" />
            </section>
        )
    }

    if (erro || !sobre) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 text-center">
                <p className="text-sm text-neutral-400">
                    Não foi possível carregar as informações.
                </p>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-3xl px-6 py-10 space-y-10">
            <header className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-white/10 text-center sm:text-left">
                <img src={sobre.avatar_url} alt={`Foto de perfil de ${sobre.name}`} width="112" height="112" className="w-28 h-28 rounded-full object-cover ring-1 ring-white/15 shrink-0" />

                <div className="flex flex-col gap-3 flex-1">
                    <div>
                        <h1 className="text-2xl font-semibold text-white tracking-tight">
                            {sobre.name}
                        </h1>
                        {sobre.bio && (
                            <p className="text-neutral-400 text-sm leading-relaxed mt-1.5 max-w-xl">
                                {sobre.bio}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-sm text-neutral-400 pt-1">
                        {sobre.location && (
                            <span className="flex items-center gap-1.5">
                                <svg className="w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" />
                                    <circle cx="12" cy="11" r="2" />
                                </svg>
                                {sobre.location}
                            </span>
                        )}

                        {sobre.html_url && (
                            <a href={sobre.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                </svg>
                                GitHub
                            </a>
                        )}

                        {sobre.twitter_username && (
                            <a href={`https://x.com/${sobre.twitter_username}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                                @{sobre.twitter_username}
                            </a>
                        )}

                        {sobre.email && (
                            <a href={`mailto:${sobre.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
                                <svg className="w-4 h-4 text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                {sobre.email}
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {sobre.readme && <ReadmeConteudo markdown={sobre.readme} />}
        </section>
    );
}