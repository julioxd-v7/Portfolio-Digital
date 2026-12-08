# Portfólio · Júlio Vinícius

Portfólio pessoal de Júlio Vinícius, desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas em Paulista, PE.

O site tem um universo próprio: um mar em estilo ukiyo-e, o navio Sunny navegando, uma mascote (Soph) que anda pela página e conversa com o visitante, um Sol e uma Lua que trocam o tema com transições cinematográficas e uma rádio virtual com dois discos.

**No ar:** https://portfoliojuliov.vercel.app

Feito com **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS**, ícones do Lucide e logos via `react-icons`. O build gera um site estático.

## Rodar no computador

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera o site estático em out/
```

Testes (Node 20+):

```bash
node --test tests/julie.test.mjs
node --test tests/sun-animation.test.mjs
```

## Publicar

O projeto usa `output: "export"` em `next.config.ts`, então qualquer hospedagem estática serve.

- **Vercel (atual):** o projeto `portfolio.juliov` publica sozinho a cada `git push` na branch `main`.
- **Netlify:** build `npm run build`, pasta `out`.
- **GitHub Pages:** rode `npm run build` e publique a pasta `out`.

Depois de trocar de endereço, atualize `site.url` em `src/data/profile.ts`, que é usado no SEO, no sitemap e nas prévias de link.

## Seções da página

| Seção | Componente |
|---|---|
| Abertura (nome desenhado e maré subindo, uma vez por visita) | `src/components/Intro.tsx` |
| Cabeçalho fixo com a seção atual destacada | `src/components/Header.tsx` |
| Início: foto, apresentação, Sol/Lua e TV arcade de tecnologias | `src/components/Hero.tsx`, `src/components/skills-tv/` |
| Sobre mim, com o caderno e o minijogo dos cristais | `src/components/About.tsx`, `src/components/Notebook.tsx` |
| Projetos | `src/components/Projects.tsx` |
| Experiência | `src/components/Experience.tsx` |
| Formação e certificações (com o Gengar dançando no modo escuro) | `src/components/Education.tsx` |
| Mar com o Sunny navegando | `src/components/SeaBand.tsx`, `src/components/HeroSurf.tsx` |
| Contato | `src/components/Contact.tsx` |
| Rodapé: onda grande com o Snoopy surfando e praia com pedras | `src/components/Footer.tsx`, `src/components/SnoopyRider.tsx`, `src/components/ocean.tsx` |

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Foto, headline e grupos de tecnologias da TV arcade | `src/data/hero.ts` |
| Nome, contatos, sobre mim, experiência, formação e certificados | `src/data/profile.ts` |
| Projetos e "Mais no GitHub" | `src/data/projects.ts` |
| Músicas da rádio | `src/components/radio/tracks.ts` |
| Cores dos temas diurno e noturno | `src/app/themes.css` |
| Estilos globais | `src/app/globals.css` |
| Fontes e cores base | `tailwind.config.ts` |

A foto fica em `public/julio.jpg`. Para trocar, substitua o arquivo.

Para usar um print real de um projeto, salve a imagem em `public/projects/` (proporção 16:10) e preencha `image: "/projects/arquivo.png"` no projeto em `src/data/projects.ts`.

## Temas diurno e noturno

Clicar no **Sol** leva ao tema noturno e clicar na **Lua** volta ao diurno. Na primeira visita o site segue o tema do sistema, e a escolha manual fica salva no navegador (`portfolio.theme`).

- Controlador: `src/components/theme.ts` (hook `useTheme`, função `toggleTheme`, evento `portfolio:theme`)
- Paletas e detalhes de cada tema: `src/app/themes.css`
- Personagens: `src/components/sun/` (Sol em camadas e Lua sinistra, que sorri e dá trancos com a cabeça)

O Sol muda de humor conforme o relógio do visitante:

| Horário | Humor |
|---|---|
| 4h30 – 12h | manhã |
| 12h – 18h | tarde |
| 18h – 21h | cansado |
| 21h – 4h30 | dormindo |

A regra fica em `periodAt()`, em `src/components/sun/sunAnimation.ts`, e é coberta pelos testes.

### Transições

Cada direção tem a sua transição, de cerca de 3 segundos. Dá para pular com o botão ou com Esc. Quem prefere menos movimento troca o tema na hora, sem animação.

- **Dia → noite, `CurrentsTransition`** (`src/components/CurrentsTransition.tsx`): shader WebGL inspirado em *Currents*, do Tame Impala. Uma esfera cromada cai por linhas roxas fluidas e, no impacto, o tema noturno aparece pela deformação das linhas. Sem WebGL, usa uma versão em Canvas 2D.
- **Noite → dia, `AscensionTransition`** (`src/components/AscensionTransition.tsx`): inspirada em *Highest in the Room*, do Travis Scott. A câmera sai de dentro das nuvens para um mar de nuvens em perspectiva (shader WebGL), com céu estrelado e uma escada de madeira em chamas (`public/assets/ladder.webp`) subindo. As nuvens se abrem para revelar o tema claro.

As duas emitem o evento `portfolio:currents-stage` (`fall`, `impact`, `ascend`, `dawn`, `done`) para a Soph reagir.

## Soph, a mascote

A pasta `src/components/julie/` reúne a mascote que anda pelo site, troca de pose, fala sobre a seção que o visitante está lendo e se teletransporta com um efeito de glitch. O visitante pode ajustar ou ocultar a Soph pelo botão de preferências ao lado dela.

- As falas e regras de comportamento ficam em `behavior.ts` (cobertas por `tests/julie.test.mjs`).
- As poses ficam em `public/assets/julie/` (uma versão para cada tema).
- Os lugares onde ela pode parar são marcados com `data-julie-slot` no HTML.

Ela também escuta eventos do resto do site: `portfolio:sun` (clique no Sol), `portfolio:currents-stage` (transições) e `portfolio:radio` (rádio tocando).

## Rádio JULIO FM — Tune into my world

`src/components/radio/DigitalRadio.tsx` é um toca-discos virtual que fica no canto da tela. Dá para arrastá-lo para qualquer lugar, e ele guarda a posição.

- **Minimizado:** mostra o vinil girando, o nome da faixa, o botão de tocar/pausar e um indicador de nível. Clicando, ele abre.
- **Aberto:** mostra o prato com o disco, a agulha, os alto-falantes, um display com a estação e a música, o equalizador e a luz ON AIR.
- **Discos:** de dia toca a *Ascension Radio* (HIGHEST IN THE ROOM, Travis Scott); à noite, a *Currents Radio* (The Less I Know the Better, Tame Impala). As imagens ficam em `public/assets/radio/`.
- **Troca de tema:** a agulha levanta, a música pausa, o disco sai, o novo entra e a música volta a tocar se o visitante já tinha autorizado.
- **Música:** nada toca sem o clique em "Ouvir agora". O áudio vem do player oficial do Spotify (iFrame API), carregado só quando alguém mexe na rádio.
- **Limitações do Spotify:** quem não está logado ouve uma prévia de 30 segundos, e o player não permite controlar o volume pelo site.
- **Soph:** enquanto a música toca, a Soph põe fones, balança a cabeça e, de vez em quando, dança ou vai até o toca-discos.

Para trocar uma música, substitua o `uri` em `src/components/radio/tracks.ts` pelo código da faixa no Spotify (o trecho depois de `/track/` no link de compartilhar).

## Acessibilidade e desempenho

- Todas as animações respeitam `prefers-reduced-motion`.
- Há link "Pular para o conteúdo", foco visível e rótulos para leitores de tela.
- O layout é responsivo do celular ao desktop, sem rolagem lateral.
- As fontes ficam hospedadas no próprio site (`@fontsource-variable`).
- As animações pesadas param quando a aba fica em segundo plano.
- O SEO inclui título, descrição, Open Graph, dados estruturados de pessoa, sitemap e robots.

## Estrutura

```
public/
  assets/         poses da Soph, discos da rádio, escada, Gengar, Snoopy, nuvens
  julio.jpg       foto do perfil
src/
  app/            layout (SEO), página, estilos globais, temas e rádio, ícone, robots, sitemap
  components/     seções da página, transições, abertura, mar e ondas
    julie/        mascote Soph
    radio/        rádio JULIO FM
    skills-tv/    TV arcade de tecnologias
    sun/          Sol e Lua
  data/           conteúdo do site (perfil, hero, projetos)
  hooks/          useSkillCarousel
tests/            testes da Soph e do Sol (node --test)
```

## Créditos

- As músicas tocam pelo player oficial do Spotify; os direitos são dos artistas e gravadoras.
- Gengar (Pokémon) e Snoopy (Peanuts) pertencem aos seus donos e aparecem aqui apenas como homenagem, num projeto pessoal e sem fins comerciais.
