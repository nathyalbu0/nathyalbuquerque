# Portfólio — Nathaly de Albuquerque Silva

Versão organizada do portfólio: o código que antes vivia em um único
`index.html` gigante agora está separado em pastas. Visual, textos e
comportamento são exatamente os mesmos do site publicado — incluindo a
personagem acenando na abertura, a personagem digitando na seção Sobre,
o botão "Baixar currículo", os detalhes lilás e os 5 projetos.

## Estrutura

```
portfolio-nathaly-organizado/
├── index.html                  ← página principal (só o HTML)
├── README.md                   ← este arquivo
├── css/
│   └── estilos.css             ← todos os estilos do site
├── js/
│   ├── 01-hero-e-sobre.js      ← abertura + seção Sobre (personagem)
│   ├── 02-projetos.js          ← grade de projetos, filtros e painel
│   ├── 03-habilidades.js       ← seção Habilidades & Expertise
│   ├── 04-experiencia.js       ← seção Experiência Profissional
│   ├── 05-formacao.js          ← seção Formação & Aprendizado (+ Idiomas)
│   ├── 06-contato.js           ← Contato & Rodapé (copiar e-mail,
│   │                              baixar currículo etc.)
│   ├── 07-progresso-leitura.js ← barrinha lilás de progresso no topo
│   └── 08-cinema-projetos.js   ← tela cinematográfica de cada projeto
│                                  (textos e dados dos 5 projetos aqui)
└── assets/
    ├── curriculo-nathaly-albuquerque.pdf  ← botão "Baixar currículo"
    ├── imagens/
    │   ├── beleza-que-empodera/  ← 40 fotos do ensaio, colagens e logo
    │   └── personagem/           ← capas (poster) dos vídeos da personagem
    └── videos/
        ├── personagem/           ← acenando (abertura) e digitando (Sobre)
        ├── empreendedoras-pnorte/ ← capa + 4 takes da navegação
        ├── hlti-tecnologia/       ← capa + vídeos do protótipo
        ├── churros/               ← capa + takes do Aureo Churros
        └── boa-vizinhanca/        ← 4 takes da página Beleza que Empodera
```

## Como abrir no seu computador

1. Descompacte o zip (se ainda não fez).
2. Abra o arquivo `index.html` no navegador (dois cliques).

Pronto: funciona direto do arquivo, sem servidor. Só as fontes do Google
precisam de internet; sem conexão o site abre com fontes do sistema.

> Não mova nem renomeie as pastas `css/`, `js/` e `assets/` — o
> `index.html` procura os arquivos nesses caminhos.

## Como publicar (hospedagem estática)

Suba a pasta inteira, do jeito que está, em qualquer hospedagem de site
estático (Vercel, Netlify, GitHub Pages etc.), mantendo o `index.html`
na raiz. Não precisa de build nem de servidor.

## Onde editar o quê

- **Textos das seções** (Hero, Sobre, Habilidades, Experiência,
  Formação, Contato): direto no `index.html`.
- **Textos e dados dos projetos** (descrições, contribuições, vídeos):
  em `js/08-cinema-projetos.js` (tela do projeto) e `js/02-projetos.js`
  (grade e painel).
- **Cores e visual**: em `css/estilos.css` — as seções estão separadas
  pelos comentários "ETAPA" ao longo do arquivo.
- **Trocar uma foto ou vídeo**: substitua o arquivo na pasta do projeto
  mantendo o mesmo nome, ou aponte o caminho novo no HTML/JS.
- **Atualizar o currículo**: substitua
  `assets/curriculo-nathaly-albuquerque.pdf` pelo PDF novo, com o mesmo
  nome — o botão "Baixar currículo" já aponta para ele.
