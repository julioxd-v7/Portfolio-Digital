import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./themes.css";
import "./radio.css";
import { profile, site } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  applicationName: `${profile.name} · Portfólio`,
  authors: [{ name: profile.fullName, url: profile.github }],
  creator: profile.fullName,
  keywords: [
    "Júlio Vinícius",
    "desenvolvedor de software",
    "desenvolvedor web",
    "Next.js",
    "React",
    "TypeScript",
    "Paulista",
    "Pernambuco",
    "Recife",
    "Análise e Desenvolvimento de Sistemas",
    "MangueX",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: `${profile.name} · Portfólio`,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050810",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: "Desenvolvedor de Software",
  email: `mailto:${profile.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Paulista", addressRegion: "PE", addressCountry: "BR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UNINASSAU" },
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Marca a página como "com JavaScript" antes de pintar, para as animações de entrada. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');(()=>{let t;try{t=localStorage.getItem('portfolio.theme')}catch{}document.documentElement.dataset.theme=t==='day'||t==='night'?t:matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'})()" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue focus:px-5 focus:py-3 focus:font-semibold"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
