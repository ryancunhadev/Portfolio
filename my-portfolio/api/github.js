import { marked } from "marked";

const CONFIG = {
    usuario: "ryancunhadev",
    orgs: ["estudos-ryan"],
    ignorar: ["portfolio", "ryancunhadev"],
    reposExtras: [],
    incluirForks: false,
    cacheMinutos: 60,
};

const RAW = "https://raw.githubusercontent.com";
const API = "https://api.github.com";
const headers = { "User-Agent": "Vercel-Portfolio" };

const fetchJson = (url) => fetch(url, { headers }).then((r) => (r.ok ? r.json() : null));

async function buscarReadme(owner, repo, branch = "main") {
    for (const arquivo of ["README.md", "readme.md", "Readme.md"]) {
        const res = await fetch(`${RAW}/${owner}/${repo}/${branch}/${arquivo}`);
        if (!res.ok) continue;

        const imagens = new Set();
        const htmlBruto = marked.parse(await res.text(), { gfm: true, breaks: true });
        const html = htmlBruto.replace(
            /<img\b([^>]*?)\bsrc=(["'])(.*?)\2([^>]*)>/gi,
            (_, antes, __, src, depois) => {
                const limpo = src.trim();
                const url = /^(https?:\/\/|data:)/i.test(limpo)
                    ? limpo.replace(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i, `${RAW}/$1/$2/$3`)
                    : `${RAW}/${owner}/${repo}/${branch}/${limpo.replace(/^(\.\/|\/)+/, "")}`;
                imagens.add(url);
                return `<img${antes}src="${url}"${depois}>`;
            }
        );

        return { readme: html, imagens: [...imagens] };
    }
    return { readme: null, imagens: [] };
}

const enriquecerRepo = async (repo) => repo ? { ...repo, ...(await buscarReadme(repo.owner.login, repo.name, repo.default_branch)) } : null;

export async function GET() {
    try {
        const ignorados = new Set(CONFIG.ignorar.map((n) => n.toLowerCase()));

        const [sobre, reposUser = [], ...listasExtras] = await Promise.all([
            fetchJson(`${API}/users/${CONFIG.usuario}`),
            fetchJson(`${API}/users/${CONFIG.usuario}/repos?per_page=100`),
            ...CONFIG.orgs.map((org) => fetchJson(`${API}/orgs/${org}/repos?per_page=100`)),
            ...CONFIG.reposExtras.map((slug) => fetchJson(`${API}/repos/${slug}`)),
        ]);

        if (!sobre || !reposUser) throw new Error("Falha na API do GitHub");

        const branchPerfil =
            reposUser.find((r) => r.name.toLowerCase() === CONFIG.usuario.toLowerCase())?.default_branch || "main";

        const reposFiltrados = [reposUser, ...listasExtras]
            .flat()
            .filter((r) => r && !r.private && (CONFIG.incluirForks || !r.fork) && !ignorados.has(r.name.toLowerCase()))
            .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

        const [perfil, repositorios] = await Promise.all([
            buscarReadme(CONFIG.usuario, CONFIG.usuario, branchPerfil),
            Promise.all(reposFiltrados.map(enriquecerRepo)),
        ]);

        return Response.json(
            {
                repositorios,
                sobre: { ...sobre, readme: perfil.readme },
                expiraEm: Date.now() + CONFIG.cacheMinutos * 60_000,
            },
            {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Cache-Control": `s-maxage=${CONFIG.cacheMinutos * 60}, stale-while-revalidate`,
                },
            }
        );
    } catch (error) {
        return Response.json({ erro: "Erro ao carregar dados do GitHub.", detalhes: error.message }, { status: 500 });
    }
}