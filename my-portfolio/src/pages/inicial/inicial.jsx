import { Link } from "react-router-dom";
import { BANNERS } from "../../config/banner";
import Banner from "../../components/banner/banner";

export default function TelaInicial() {
    return (
        <div className="space-y-20 pb-16">
            <section className="flex flex-col items-center px-6 pt-12 md:pt-16 justify-center">
                <div data-aos="fade-down" className="flex flex-col items-center gap-4 mb-10 max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-[0.2em] uppercase text-neutral-400 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Ryan • Desenvolvedor Full-Stack
                    </span>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase leading-[1.1] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent"
                    >
                        Transformando Ideias em Sistemas
                    </h1>

                    <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed"
                    >
                        Desenvolvimento de aplicações web modernas, APIs escaláveis e interfaces focadas em performance e experiência do usuário.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2" >
                        <Link
                            to="/projetos"
                            className="inline-flex items-center gap-2 h-10 px-6 rounded-md bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors"
                        >
                            <span>Explorar Portfólio</span>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>

                        <Link
                            to="/sobre"
                            className="inline-flex items-center h-10 px-6 rounded-md bg-[#121212] text-neutral-200 border border-[#262626] hover:border-[#404040] hover:text-white text-sm font-medium transition-colors"
                        >
                            Sobre mim
                        </Link>
                    </div>
                </div>

                <div className="w-full max-w-6xl">
                    <Banner banners={BANNERS} />
                </div>
            </section>

            <section className="flex flex-col gap-8 px-6 max-w-6xl mx-auto w-full">
                <div className="text-center space-y-2">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
                        Especialidades
                    </span>
                    <h2 className="font-bold text-2xl md:text-3xl text-white tracking-tight">
                        Como posso te ajudar?
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div
                        data-aos="fade-right"
                        data-aos-delay="200"
                        className="flex flex-col items-start justify-between gap-5 p-6 rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors"
                    >
                        <div className="w-11 h-11 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-amber-400">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <path d="M3 9h18M9 21V9" />
                            </svg>
                        </div>

                        <div className="space-y-1.5">
                            <h3 className="font-bold text-lg text-white tracking-tight">
                                Design e Front-end
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                                Criação de sites institucionais, landing pages e plataformas rápidas e responsivas.
                            </p>
                        </div>
                    </div>

                    <div
                        data-aos="fade-left"
                        data-aos-delay="400"
                        className="flex flex-col items-start justify-between gap-5 p-6 rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors"
                    >
                        <div className="w-11 h-11 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-emerald-400">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="3" width="20" height="7" rx="1.5" />
                                <rect x="2" y="14" width="20" height="7" rx="1.5" />
                                <path d="M6 6.5h.01M6 17.5h.01" />
                            </svg>
                        </div>

                        <div className="space-y-1.5">
                            <h3 className="font-bold text-lg text-white tracking-tight">
                                APIs e Back-end
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                                Criação de APIs, autenticação e integrações com bancos de dados para as suas necessidades.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col md:flex-row items-center justify-between gap-8 p-8 rounded-md bg-[#0e0e0e] border border-[#222222] hover:border-[#3a3a3a] transition-colors relative overflow-hidden">
                        <div className="flex flex-col items-start gap-3 max-w-xl relative z-10">
                            <span className="text-[11px] font-mono font-semibold uppercase tracking-widest px-2.5 py-1 rounded bg-white/5 text-neutral-300 border border-white/10">
                                Mais Visto
                            </span>
                            <h3 className="font-bold text-2xl md:text-3xl text-white tracking-tight">
                                Desenvolvimento Full-Stack (Front & Back)
                            </h3>
                            <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
                                Sistemas completos. Do design, performance e segurança até a arquitetura do sistema.
                            </p>
                            <Link
                                to="/projetos"
                                className="mt-2 inline-flex items-center gap-2 h-10 px-5 rounded-md bg-white text-black hover:bg-neutral-200 transition-colors text-sm font-semibold"
                            >
                                <span>Ver Projetos Completos</span>
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                                </svg>
                            </Link>
                        </div>

                        <div className="flex items-center justify-center relative w-32 h-32 md:w-40 md:h-40 shrink-0 text-sky-400/80">
                            <svg
                                viewBox="-11.5 -10.23174 23 20.46348"
                                className="w-full h-full drop-shadow-[0_0_20px_rgba(56,189,248,0.2)] animate-[spin_20s_linear_infinite]"
                            >
                                <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                                <g stroke="currentColor" strokeWidth="1" fill="none">
                                    <ellipse rx="11" ry="4.2" />
                                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 max-w-6xl mx-auto w-full overflow-y-hidden">
                <div className="text-center space-y-2 mb-8">
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
                        Compromisso
                    </span>
                    <h2 className="font-bold text-2xl md:text-3xl text-white tracking-tight">
                        Por que construir seu projeto comigo?
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="p-6 flex flex-col gap-3 items-start rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors h-full"
                    >
                        <div className="w-10 h-10 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-neutral-200">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                            </svg>
                        </div>
                        <p className="font-semibold text-white tracking-tight text-sm">
                            Entrega no prazo
                        </p>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            Cronograma transparente com atualizações constantes durante cada etapa.
                        </p>
                    </div>

                    <div
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="p-6 flex flex-col gap-3 items-start rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors h-full"
                    >
                        <div className="w-10 h-10 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-neutral-200">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                            </svg>
                        </div>
                        <p className="font-semibold text-white tracking-tight text-sm">
                            Sistemas Seguros
                        </p>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            Boas práticas de autenticação, validação de dados e proteção de rotas.
                        </p>
                    </div>

                    <div
                        data-aos="fade-up"
                        data-aos-delay="300"
                        className="p-6 flex flex-col gap-3 items-start rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors h-full"
                    >
                        <div className="w-10 h-10 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-neutral-200">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <p className="font-semibold text-white tracking-tight text-sm">
                            Suporte após a entrega
                        </p>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            Acompanhamento pós-publicação para garantir estabilidade e ajustes.
                        </p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="400" className="p-6 flex flex-col gap-3 items-start rounded-md bg-[#0b0b0b] border border-[#222222] hover:border-[#3a3a3a] transition-colors h-full">
                        <div className="w-10 h-10 rounded-md bg-[#151515] border border-[#262626] flex items-center justify-center text-neutral-200">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                            </svg>
                        </div>
                        <p className="font-semibold text-white tracking-tight text-sm">
                            Performance otimizada
                        </p>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                            Código limpo, carregamento rápido e SEO técnico bem estruturado.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}