const usernameGithub = "ryancunhadev"

const redes = [
    { label: "Twitter / X", url: "https://x.com/ryancunhadev" },
    { label: "GitHub", url: `https://github.com/${usernameGithub}` },
]

const rotasMenu = [
    { nome: "Início", path: "/", description: "Portfólio de Ryan Cunha, Desenvolvedor Full Stack." },
    { nome: "Projetos", path: "/projetos", description: "Confira os projetos desenvolvidos por Ryan Cunha." },
    { nome: "Sobre", path: "/sobre", description: "Conheça Ryan Cunha, sua trajetória e experiência como Desenvolvedor Full Stack." },
    { nome: "Curriculos / CV", path: "/curriculos", description: "Confira o currículo de Ryan Cunha." },
]

const ignorarRepo = [
    usernameGithub,
    "Portfolio"
] || []

export { rotasMenu, ignorarRepo, redes }