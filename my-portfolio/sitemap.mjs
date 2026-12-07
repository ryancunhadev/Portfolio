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
    const listaPaginas = rotasEstaticas.map((rota) => {
        const url = rota.path === "/" ? URL_BASE : `${URL_BASE}${rota.path}`;
        const desc = rota.description || `Seção ${rota.nome} do portfólio de Ryan Cunha.`;
        return `- [${rota.nome}](${url}): ${desc}`;
    }).join("\n");

    const listaRedes = redes.map((rede) => `- [${rede.label}](${rede.url})`).join("\n");

    const llmTXT = `# Ryan Cunha — Desenvolvedor Web Full-Stack

> Portfólio oficial de Ryan Cunha (${URL_BASE}). Desenvolvedor especializado na criação de aplicações web modernas, responsivas e performáticas, reunindo projetos práticos, código-fonte, habilidades técnicas e canais de contato.

## Identidade

- **Profissional:** Ryan Cunha
- **Especialidade:** Desenvolvimento Web Full-Stack (Front-end e Back-end)
- **Tecnologias:** JavaScript, React, Next.js, Node.js, Tailwind CSS, HTML5, CSS3, Git
- **Idioma:** Português (pt-BR)

## Páginas

${listaPaginas}

## Redes

${listaRedes}
`;

    fs.writeFileSync("./public/llms.txt", llmTXT, "utf8");
}

await generateSitemap();
await generateLLM();