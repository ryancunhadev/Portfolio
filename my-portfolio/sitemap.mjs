import fs from "fs";
import { rotasMenu, redes } from "./src/config/rotas.js";

const URL_BASE = "https://ryancunha.vercel.app";

const rotasEstaticas = rotasMenu.filter((rota) => !rota.path.includes(":"));

async function generateSitemap() {
    const dataAtual = new Date().toISOString().split("T")[0];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    rotasEstaticas.forEach((rota) => {
        const caminho = rota.path === "/" ? "" : rota.path;
        const priority = caminho === "" ? "1.00" : "0.80";

        xml += `  <url>\n`;
        xml += `    <loc>${URL_BASE}${caminho}</loc>\n`;
        xml += `    <lastmod>${dataAtual}</lastmod>\n`;
        xml += `    <changefreq>weekly</changefreq>\n`;
        xml += `    <priority>${priority}</priority>\n`;
        xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    fs.mkdirSync("./public", { recursive: true });
    fs.writeFileSync("./public/sitemap.xml", xml, "utf8");
}

async function generateLLM() {
    const headers = {
        "User-Agent": "ryancunha-portfolio-builder",
        Accept: "application/vnd.github+json",
    };

    let textoProjetos = "";

    try {
        const response = await fetch(
            "https://api.github.com/orgs/estudos-ryan/repos",
            { headers }
        );

        if (!response.ok) {
            throw new Error(`GitHub API retornou status ${response.status}`);
        }

        const dados = await response.json();

        textoProjetos = dados
            .filter((repo) => !repo.fork)
            .map(
                (repo) => `### ${repo.name}

- Linguagem: ${repo.language || "Não informada"}
- Descrição: ${repo.description || "Descrição indisponível"}
- Tópicos: ${repo.topics?.length ? repo.topics.join(", ") : "Nenhum informado"}
- Repositório: ${repo.html_url}
${repo.homepage ? `- Demo online: ${repo.homepage}\n` : ""}`
            )
            .join("\n");
    } catch (error) {
        console.error("Aviso ao buscar repositórios para llms.txt:", error.message);
        textoProjetos = `Consulte a lista completa de projetos em ${URL_BASE}/projetos.\n`;
    }

    const listaRedes = redes
        .map((rede) => `- [${rede.label}](${rede.url})`)
        .join("\n");

    const listaPaginas = rotasEstaticas
        .map((rota) => {
            const url = rota.path === "/" ? URL_BASE : `${URL_BASE}${rota.path}`;
            const desc = rota.description ? `: ${rota.description}` : "";
            return `- [${rota.nome}](${url})${desc}`;
        })
        .join("\n");

    const llmTXT = `# Portfólio - Ryan Cunha

> Portfólio pessoal de Ryan Cunha, desenvolvedor Web Full-Stack, apresentando projetos, experiências, habilidades técnicas e tecnologias utilizadas no desenvolvimento.

## Páginas principais

${listaPaginas}

## Redes Sociais

${listaRedes}

## Projetos

${textoProjetos.trim()}
`;

    fs.mkdirSync("./public", { recursive: true });
    fs.writeFileSync("./public/llms.txt", llmTXT, "utf8");
}

await generateSitemap();
await generateLLM();