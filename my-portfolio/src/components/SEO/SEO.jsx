import { Helmet } from "react-helmet-async";
import { useLocation, matchPath } from "react-router-dom";
import { rotasMenu } from "../../config/rotas";

const URL_BASE = "https://ryancunha.vercel.app";

export default function SEO() {
    const { pathname } = useLocation();

    const caminhoLimpo = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const isProjetoDetalhe = matchPath(
        { path: "/projetos/:id", end: true },
        caminhoLimpo
    );

    if (isProjetoDetalhe) {
        return (
            <Helmet>
                <html lang="pt-BR" />
                <title>Projetos</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
        );
    }

    const rota = rotasMenu.find((r) =>
        matchPath({ path: r.path, end: true }, caminhoLimpo)
    );

    if (!rota) return null;

    const url = caminhoLimpo === "/" ? URL_BASE : `${URL_BASE}${caminhoLimpo}`;
    const nomePagina = rota.title || rota.label || rota.nome;
    const titulo = caminhoLimpo === "/" || !nomePagina ? "Ryan Cunha" : `${nomePagina}`;

    const imagemSocial = `${URL_BASE}/favicon.ico`;

    return (
        <Helmet>
            <html lang="pt-BR" />
            <title>{titulo}</title>
            <link rel="canonical" href={url} />
            <meta name="description" content={rota.description} />
            <meta name="author" content="Ryan Cunha" />
            <meta name="robots" content="index, follow" />

            {/* Open Graph (LinkedIn, WhatsApp, Facebook) */}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="pt_BR" />
            <meta property="og:site_name" content="Portfólio de Ryan Cunha" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={titulo} />
            <meta property="og:description" content={rota.description} />
            <meta property="og:image" content={imagemSocial} />
            <meta property="og:image:width" content="512" />
            <meta property="og:image:height" content="512" />

            {/* Twitter / X */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={titulo} />
            <meta name="twitter:description" content={rota.description} />
            <meta name="twitter:image" content={imagemSocial} />
        </Helmet>
    );
}