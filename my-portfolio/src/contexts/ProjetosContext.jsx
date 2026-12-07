import { createContext, useContext, useState, useEffect } from "react";

const ProjetosContext = createContext(null);

async function carregarDadosGithub() {
    const CHAVE_CACHE = "cache";
    const salvo = sessionStorage.getItem(CHAVE_CACHE);

    if (salvo) {
        const dadosCache = JSON.parse(salvo);
        if (Date.now() < dadosCache.expiraEm) {
            return dadosCache;
        }
    }

    const resposta = await fetch("/api/github");
    if (!resposta.ok) {
        throw new Error("Falha ao buscar dados do GitHub");
    }

    const dados = await resposta.json();
    sessionStorage.setItem(CHAVE_CACHE, JSON.stringify(dados));
    return dados;
}

export function ProjetosProvider({ children }) {
    const [sobre, setSobre] = useState(null);
    const [projetos, setProjetos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        carregarDadosGithub().then((dados) => {
            setSobre(dados.sobre);
            setProjetos(dados.repositorios || []);
        }).catch((err) => setErro(err.message)).finally(() => setCarregando(false));
    }, []);

    if (carregando) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 flex justify-center items-center">
                <div role="status" aria-label="Carregando" className="w-8 h-8 rounded-full border-2 border-white/15 border-t-white animate-spin" />
            </section>
        );
    }

    if (erro || !sobre) {
        return (
            <section className="mx-auto max-w-3xl px-6 py-24 text-center">
                <p className="text-sm text-neutral-400">
                    Erro 500 (Internal Server Error)
                </p>
            </section>
        );
    }

    return (
        <ProjetosContext.Provider value={{ sobre, projetos }}>
            {children}
        </ProjetosContext.Provider>
    );
}

export function useProjetos() {
    return useContext(ProjetosContext);
}