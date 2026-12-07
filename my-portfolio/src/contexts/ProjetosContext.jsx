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

    return (
        <ProjetosContext.Provider value={{ sobre, projetos, carregando, erro }}>
            {children}
        </ProjetosContext.Provider>
    );
}

export function useProjetos() {
    return useContext(ProjetosContext);
}