import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { rotasMenu } from "../../config/rotas";
import { useProjetos } from "../../contexts/ProjetosContext";

export default function MenuHamburguer() {
    const { sobre } = useProjetos()
    const ultimoScroll = useRef(0);
    const menuRef = useRef(null);
    const [visivel, setVisivel] = useState(true);
    const [menuAberto, setMenuAberto] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
        setMenuAberto(false);
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => {
            const atual = window.scrollY;
            setVisivel(atual <= 60 || atual < ultimoScroll.current);
            ultimoScroll.current = atual;
            setMenuAberto((prev) => (prev ? false : prev));
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const clicarFora = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuAberto(false);
            }
        };

        if (menuAberto) document.addEventListener("mousedown", clicarFora);
        return () => document.removeEventListener("mousedown", clicarFora);
    }, [menuAberto]);

    return (
        <header ref={menuRef} className={`sticky top-0 z-10 w-full px-4 pt-4 pointer-events-none transition-transform duration-300 ${visivel ? "translate-y-0" : "-translate-y-full"}`}>
            <div className="pointer-events-auto mx-auto max-w-5xl h-13 pl-5 pr-2 rounded-full bg-[#111111]/75 backdrop-blur-xl border border-white/10 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-white tracking-tight shrink-0">
                    {sobre.name}{" "}
                    <span className="text-neutral-400 font-mono font-normal">
                        Dev
                        <span className="animate-[pulse_0.8s_steps(1,start)_infinite] text-emerald-400 select-none">
                            _
                        </span>
                    </span>
                </p>

                <nav className="hidden md:flex items-center gap-1">
                    {rotasMenu.map((link, index) => (
                        <NavLink key={index} to={link.path} className={({ isActive }) => `px-4 py-1.5 rounded-full text-sm transition-all duration-200 ${isActive ? "bg-white text-black font-semibold shadow-sm" : "text-neutral-400 font-medium hover:text-white hover:bg-white/[0.06]"}`} >
                            {link.nome}
                        </NavLink>
                    ))}
                </nav>

                <button type="button" onClick={() => setMenuAberto((prev) => !prev)} aria-expanded={menuAberto} aria-label={menuAberto ? "Fechar menu" : "Abrir menu"} className="md:hidden w-9 h-9 rounded-full bg-white/[0.07] hover:bg-white/15 text-white flex items-center justify-center transition-colors" >
                    <div className="relative w-4 h-2 flex flex-col justify-between pointer-events-none">
                        <span className={`h-px w-full bg-current rounded-full transition-all duration-200 origin-center ${menuAberto ? "translate-y-[3.5px]" : ""}`} />
                        <span className={`h-px w-full bg-current rounded-full transition-all duration-200 origin-center ${menuAberto ? "-translate-y-[3.5px]" : ""}`} />
                    </div>
                </button>
            </div>

            {menuAberto && (
                <div className="pointer-events-auto md:hidden absolute left-4 right-4 top-full mt-2 mx-auto max-w-3xl p-2 rounded-2xl bg-[#111111]/95 backdrop-blur-xl border border-white/10 shadow-2xl">
                    <nav className="flex flex-col gap-1">
                        {rotasMenu.map((link, index) => (
                            <NavLink key={index} to={link.path} onClick={() => setMenuAberto(false)} className={({ isActive }) => `px-4 py-3.5 rounded-xl text-sm transition-colors flex items-center justify-between ${isActive ? "bg-white text-black font-semibold" : "text-neutral-400 font-medium hover:text-white hover:bg-white/[0.06]"}`} >
                                <span>{link.nome}</span>
                                <span className="text-xs opacity-50">↗</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}