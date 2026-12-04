# Portfólio · Júlio Vinícius

Portfólio pessoal de Júlio Vinícius, desenvolvedor de software em Paulista, PE.
Feito com **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Lucide Icons**.
Identidade visual em preto, azul elétrico (#287BFF) e branco, com ciano (#00CFFF) só em pequenos detalhes.

## Rodar no computador

```bash
npm install
npm run dev        # abre em http://localhost:3000
```

## Publicar

O projeto gera um site estático (`output: "export"` em `next.config.ts`).

- **Vercel:** importe o repositório e clique em Deploy. Não precisa configurar nada.
- **Netlify:** build command `npm run build` e publish directory `out`.
- **GitHub Pages:** rode `npm run build` e publique a pasta `out`.

Depois de publicar, troque `site.url` em `src/data/profile.ts` pelo endereço final. Esse valor é usado no SEO, no sitemap e nas prévias de link.

## Onde editar

| O quê | Arquivo |
|---|---|
| Foto, status, headline e painéis de tecnologias da primeira tela | `src/data/hero.ts` |
| Nome, contatos, sobre mim, experiência, formação | `src/data/profile.ts` |
| Projetos e "Mais no GitHub" | `src/data/projects.ts` |
| Cores e fontes | `tailwind.config.ts` |
| Estilos globais e prévias ilustradas | `src/app/globals.css` |

### Foto e status

A foto fica em `public/julio.jpg` (copiada do seu perfil do GitHub). Para trocar, substitua o arquivo.

O selo ao lado da foto mostra o status atual ("Estagiando na FY Soluções"). Para anunciar que você está aberto a propostas, mude `status.openToWork` para `true` em `src/data/hero.ts`.

### Ícones

Os ícones da interface vêm do Lucide. O Lucide não tem logos de marcas, então os logos das tecnologias vêm do Simple Icons e os de GitHub, LinkedIn e WhatsApp do Font Awesome (ambos via `react-icons`).

### Usar print real de um projeto

As prévias dos projetos são ilustrações em código baseadas nos READMEs. Para trocar por uma captura de tela:

1. Salve a imagem em `public/projects/` (proporção 16:10, por exemplo 1600×1000).
2. Em `src/data/projects.ts`, preencha `image: "/projects/nome-do-arquivo.png"` no projeto.

## Sol animado e integração com Julie

O Sol usa um SVG em camadas e respeita a preferência por movimento reduzido. O visitante pode ocultá-lo pelo botão abaixo do personagem.

Quando a mascote Julie estiver no site, marque o elemento dela com `data-julie`. A animação ou fala da mascote pode emitir `window.dispatchEvent(new CustomEvent("portfolio:julie", { detail: { action: "pose" } }))`. As ações aceitas são `pose`, `speak` e `look`. Julie também pode ouvir `portfolio:sun` para reagir ao clique no Sol. O campo `detail.expression` descreve a expressão ativada.

## Estrutura

```
src/
  app/          layout (SEO, metadados, JSON-LD), página, estilos, ícone, robots e sitemap
  components/   Header, Hero, About, Projects, Experience, Education, Contact, Footer
  data/         todo o conteúdo do site
```

## Recursos

- Cabeçalho fixo durante a rolagem, com a seção atual destacada e menu próprio no celular
- Animações de entrada suaves, desligadas para quem prefere movimento reduzido
- Responsivo do celular ao desktop, sem rolagem lateral
- Acessível: link "Pular para o conteúdo", foco visível, rótulos para leitores de tela
- Fontes hospedadas no próprio site (sem depender do Google Fonts)
- SEO: título, descrição, Open Graph, dados estruturados de pessoa, sitemap e robots

## Temas diurno e noturno

O Sol ativa o tema noturno e a Lua retorna ao tema diurno. Na primeira visita, o site segue o tema do sistema. A escolha manual é salva no navegador.

A paleta fica em `src/app/themes.css`. O controlador está em `src/components/theme.ts`, e a Lua articulada está em `src/components/sun/MoonCharacter.tsx`.
