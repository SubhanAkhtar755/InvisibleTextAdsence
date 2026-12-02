import InvisibleGenerator from "@/app/br/components/InvisibleGeneratorBr";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

export const dynamic = "force-static";
export const revalidate = false;

// ─── METADATA (SEO / AEO / GEO) ─────────────────────────────────────────────
export const metadata = {
  title: "Espaço Invisível (ㅤ) - Copiar e Colar Grátis 2026",
  description:
    "Copie espaço invisível grátis e cole no Free Fire, Instagram, WhatsApp e TikTok. Testado em 2026, funciona no celular, sem cadastro.",
  keywords: [
    "espaço invisível",
    "espaço invisivel",
    "espaço invisível ff",
    "letra invisível",
    "espaço invisível copiar",
    "caractere invisível",
    "nome invisivel",
    "espaço invisível instagram",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/br/caractere-invisivel/",
    languages: {
      "en-US": "https://invisiblemsg.com/",
      "pt-BR": "https://invisiblemsg.com/br/caractere-invisivel/",
    },
  },
  openGraph: {
    title: "Espaço Invisível (ㅤ) - Copiar e Colar Grátis 2026",
    description:
      "Copie espaço invisível grátis e cole no Free Fire, Instagram, WhatsApp e TikTok. Testado em 2026.",
    url: "https://invisiblemsg.com/br/caractere-invisivel/",
    locale: "pt_BR",
    type: "website",
  },
};

// ─── SCHEMA (structured data for AEO / AI Overviews / LLM answers) ──────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Gerador de Espaço Invisível",
    url: "https://invisiblemsg.com/br/caractere-invisivel/",
    description:
      "Copie espaço invisível grátis e cole em qualquer aplicativo ou jogo. Ferramenta online sem cadastro, testada em 2026.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    inLanguage: "pt-BR",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    featureList: [
      "Copiar espaço invisível com um clique",
      "Gerador de caractere invisível em quantidade",
      "Funciona no Free Fire, Instagram, WhatsApp e TikTok",
      "Testado em celular Android e iPhone",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Como copiar e colar espaço invisível",
    description: "Passos para copiar um espaço invisível e usar em qualquer app.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Escolher o caractere",
        text: "Escolha um espaço invisível (pequeno, médio ou grande) no gerador acima.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Copiar",
        text: "Toque no botão Copiar para colocar o espaço invisível na área de transferência.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Colar",
        text: "Cole o caractere no nick, bio, mensagem ou nome de perfil desejado.",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "O que é espaço invisível?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Espaço invisível é um caractere Unicode que ocupa espaço no texto, mas não aparece na tela. Ele é diferente do espaço comum do teclado porque a maioria dos aplicativos aceita esse caractere como texto válido, mesmo quando bloqueia um espaço em branco normal.",
        },
      },
      {
        "@type": "Question",
        name: "Como copiar espaço invisível?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Toque em um dos botões do gerador nesta página para copiar o espaço invisível para a área de transferência. Depois é só abrir o aplicativo desejado e colar no campo de nome, nick, bio ou mensagem.",
        },
      },
      {
        "@type": "Question",
        name: "Qual espaço invisível funciona no Free Fire?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "O caractere U+3164 (Hangul Filler) é o mais aceito para nick invisível no Free Fire, pois o jogo costuma bloquear o espaço comum mas reconhece esse caractere Unicode como letra válida.",
        },
      },
      {
        "@type": "Question",
        name: "O espaço invisível funciona no WhatsApp?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim. O WhatsApp bloqueia o envio de uma mensagem só com espaço comum, mas aceita um espaço invisível como caractere de texto, permitindo enviar uma mensagem que aparenta estar vazia.",
        },
      },
      {
        "@type": "Question",
        name: "Por que o espaço invisível não funcionou no meu aplicativo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alguns aplicativos filtram determinados caracteres Unicode durante a validação. Se um espaço invisível for rejeitado, tente outro tipo de caractere no gerador, como o Hangul Filler ou o espaço sem quebra, já que cada plataforma aceita caracteres diferentes.",
        },
      },
      {
        "@type": "Question",
        name: "É seguro usar espaço invisível em jogos e redes sociais?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim, usar espaço invisível para personalizar nick, bio ou nome de perfil não viola os termos de uso da maioria das plataformas, pois se trata apenas de um caractere Unicode padrão usado para formatação.",
        },
      },
      {
        "@type": "Question",
        name: "Qual a diferença entre espaço invisível e espaço normal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "O espaço normal (barra de espaço do teclado) costuma ser removido por formulários e campos de nome quando usado sozinho. O espaço invisível é um caractere Unicode diferente, classificado de outra forma pelo sistema, por isso não é removido nas mesmas situações.",
        },
      },
      {
        "@type": "Question",
        name: "Letra invisível é a mesma coisa que espaço invisível?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sim. Letra invisível, nome invisível, texto invisível e símbolo invisível são termos diferentes usados para se referir ao mesmo tipo de caractere Unicode gerado nesta página.",
        },
      },
      {
        "@type": "Question",
        name: "Como fazer um nome invisível no Instagram?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Copie o espaço invisível no gerador, abra o Instagram, edite o nome ou o destaque, apague o texto atual e cole o caractere no lugar. Ao salvar, o nome ou o destaque aparece em branco.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Espaço Invisível",
        item: "https://invisiblemsg.com/br/caractere-invisivel/",
      },
    ],
  },
];

export default function EspacoInvisivel() {
  return (
    <main className="min-h-screen bg-gray-50" lang="pt-BR">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



      <section className="text-black">
        {/* ═══════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════ */}
        <section className="xl:px-[69px] mx-auto px-4 pt-6 pb-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            Espaço Invisível (ㅤ) —{" "}
            <span className="text-blue-600">Copiar e Colar Grátis</span>
          </h1>
          <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px]">
            Copie um espaço invisível com um clique e cole no nick, na bio ou na
            mensagem que quiser. Testado em 2026 no Free Fire, Instagram,
            WhatsApp, TikTok e Discord — sem instalar nada e sem cadastro.
          </p>
          <p className="mt-3 text-sm md:text-base leading-relaxed xl:px-[69px]">
            O teclado normal não digita esse caractere. Use o gerador abaixo
            para escolher o tamanho, testar como ele aparece e copiar o
            espaço invisível pronto para colar em qualquer app.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════
            QUICK COPY
        ═══════════════════════════════════════════════ */}
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight text-center px-4 mt-2">
          Copiar rápido — <span className="text-blue-600">espaço invisível em 1 clique</span>
        </h2>
        <p className="text-center text-sm text-gray-600 mt-1 mb-2 px-4">
          Toque em um botão para copiar na hora. O caractere continua invisível depois de colado.
        </p>
        <CopyPasteBlank />

        {/* ═══════════════════════════════════════════════
            TOOL + SIDEBAR
        ═══════════════════════════════════════════════ */}
        <section className="xl:px-[69px] mx-auto px-2 pb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
                <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]">
                  <h2 className="text-white text-base md:text-lg font-semibold">
                    Gerador de Espaço Invisível
                  </h2>
                </header>
                <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                  <strong>Nota:</strong> Os marcadores da prévia não são
                  copiados. O caractere continua invisível depois de colado.
                </p>
                <div className="p-1">
                  <InvisibleGenerator locale="pt-BR" />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[280px] shrink-0">
              <RightSidebar locale="pt-BR" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            O QUE É
        ═══════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              O que é <span className="text-blue-600">espaço invisível?</span>
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed">
              <p>
                Espaço invisível é um caractere Unicode que ocupa uma posição
                no texto, mas não tem nenhum desenho visível na tela. Ao
                colar um espaço invisível, o cursor se move e a contagem de
                caracteres aumenta, só que nada aparece para quem lê.
              </p>
              <p>
                Ele é um caractere real, padronizado no Unicode — não é um
                truque de fonte nem um espaço em branco comum. Os mais usados
                são o <strong>Hangul Filler (U+3164)</strong>, o{" "}
                <strong>Espaço de Largura Zero (U+200B)</strong> e o{" "}
                <strong>Espaço Sem Quebra (U+00A0)</strong>.
              </p>
              <p>
                A maioria dos aplicativos não aceita um campo totalmente
                vazio. O espaço invisível resolve isso: o sistema recebe um
                caractere válido, mas a pessoa que olha para o nick, a bio ou
                a mensagem não vê nada.
              </p>
              <p>
                Esse mesmo caractere costuma ser chamado de{" "}
                <strong>letra invisível</strong>, <strong>nome invisível</strong>,{" "}
                <strong>texto invisível</strong>, <strong>símbolo invisível</strong>{" "}
                ou <strong>espaço em branco</strong> — todos esses termos se
                referem ao mesmo tipo de caractere Unicode gerado nesta
                página, seja com ou sem acento (espaço invisivel).
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            QUAL USAR POR PLATAFORMA
        ═══════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Qual espaço invisível usar em cada plataforma
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
              Nem todo caractere funciona em todo app. Alguns campos removem
              o caractere na validação; outros aceitam sem problema. Veja o
              que costuma funcionar melhor, testado em 2026.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  platform: "Free Fire",
                  use: "Nick, guilda e nome do pet — espaço invisível ff",
                  best: "Hangul Filler (U+3164)",
                  link: "/invisible-name-free-fire/",
                  linkLabel: "Guia Free Fire →",
                },
                {
                  platform: "Instagram",
                  use: "Bio, destaque invisível e legendas",
                  best: "U+200B ou U+00A0",
                  link: "/blank-space-instagram/",
                  linkLabel: "Guia Instagram →",
                },
                {
                  platform: "WhatsApp",
                  use: "Mensagem vazia e nome de perfil",
                  best: "Espaço Sem Quebra (U+00A0)",
                  link: "/blank-whatsapp-message/",
                  linkLabel: "Guia WhatsApp →",
                },
                {
                  platform: "TikTok",
                  use: "Nome de usuário e bio",
                  best: "U+200B",
                  link: "/invisible-name-tiktok/",
                  linkLabel: "Guia TikTok →",
                },
                {
                  platform: "Discord",
                  use: "Apelido e mensagens em branco",
                  best: "Padrão Braille em Branco (U+2800)",
                  link: "/invisible-name-discord/",
                  linkLabel: "Guia Discord →",
                },
                {
                  platform: "iPhone / iMessage",
                  use: "Mensagem com aparência vazia",
                  best: "U+200B ou Hangul Filler",
                  link: "/invisible-ink-for-iphone/",
                  linkLabel: "Guia iPhone →",
                },
              ].map((item) => (
                <div
                  key={item.platform}
                  className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm flex flex-col gap-2"
                >
                  <h3 className="text-base font-semibold text-gray-900">{item.platform}</h3>
                  <p className="text-xs text-gray-500">{item.use}</p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Melhor caractere:</span>{" "}
                    <code className="bg-gray-100 px-1 rounded text-xs">{item.best}</code>
                  </p>
                  <a href={item.link} className="text-blue-600 underline text-xs hover:text-blue-500 mt-auto">
                    {item.linkLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            COMO USAR — PASSO A PASSO
        ═══════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Como copiar e colar <span className="text-blue-600">espaço invisível</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Três passos — menos de 10 segundos
                </h3>
                <ol className="space-y-3 text-sm md:text-base leading-relaxed">
                  {[
                    "Escolha o tamanho no gerador (pequeno, médio ou grande).",
                    "Toque em Copiar — o espaço invisível já está na área de transferência.",
                    "Cole onde precisar: nick, bio, mensagem ou nome de perfil.",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Por que não dá para digitar no teclado
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  O teclado do celular ou computador só digita caracteres
                  visíveis ou o espaço comum. O espaço invisível não tem
                  atalho em nenhum teclado padrão — a única forma confiável
                  de usá-lo é copiando de uma ferramenta como esta e colando
                  direto no campo desejado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            TABELA DE COMPATIBILIDADE
        ═══════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Compatibilidade por plataforma —{" "}
              <span className="text-blue-600">testado 2026</span>
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
              Fazemos novos testes com frequência. "Às vezes" quer dizer que o
              caractere pode precisar ser repetido 2–3 vezes, ou que a
              plataforma muda o filtro de tempos em tempos.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Plataforma</th>
                    <th className="px-4 py-2 border-b">Funciona?</th>
                    <th className="px-4 py-2 border-b">Observação</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Free Fire", "✅ Sim", "Hangul Filler cria nick em branco"],
                    ["WhatsApp", "✅ Sim", "Espaço sem quebra funciona em mensagem e status"],
                    ["TikTok", "✅ Sim", "Bio e nome de usuário limpos"],
                    ["Discord", "✅ Sim", "Padrão Braille para apelido e mensagens"],
                    ["Instagram", "⚠️ Às vezes", "Bio, comentários e destaques — pode precisar repetir"],
                    ["Telegram", "✅ Sim", "Mensagens e nome de usuário em branco"],
                    ["Facebook", "⚠️ Variável", "Depende do tipo de campo"],
                    ["Twitter / X", "✅ Sim", "Formatação de perfil"],
                    ["Roblox", "✅ Sim", "Funciona no nome de exibição"],
                  ].map(([platform, works, notes]) => (
                    <tr key={platform} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b font-medium">{platform}</td>
                      <td className="px-4 py-2 border-b">{works}</td>
                      <td className="px-4 py-2 border-b text-gray-600">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            TABELA UNICODE
        ═══════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
              Tabela Unicode — <span className="text-blue-600">tipos de espaço invisível</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
              Todos os caracteres abaixo fazem parte do padrão Unicode. Use o
              gerador no topo da página para copiar qualquer um deles.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Caractere</th>
                    <th className="px-4 py-2 border-b">Nome</th>
                    <th className="px-4 py-2 border-b">Unicode</th>
                    <th className="px-4 py-2 border-b">Visível?</th>
                    <th className="px-4 py-2 border-b">Melhor uso</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Espaço", "Comum", "U+0020", "Sim", "Digitação normal"],
                    ["NBSP", "Sem quebra", "U+00A0", "Sim", "WhatsApp, evitar quebra de linha"],
                    ["Espaço Em", "Largo", "U+2003", "Sim (largo)", "Espaçamento grande"],
                    ["Espaço Fino", "Estreito", "U+2009", "Sim (fino)", "Espaçamento sutil"],
                    ["ZWSP", "Largura zero", "U+200B", "Não", "Instagram, TikTok"],
                    ["ZWNJ", "Não-juntador", "U+200C", "Não", "Separar caracteres"],
                    ["ZWJ", "Juntador", "U+200D", "Não", "Unir caracteres"],
                    ["Hangul Filler", "Preenchedor invisível", "U+3164", "Não", "Nick de jogos"],
                    ["Braille em Branco", "Célula vazia", "U+2800", "Glifo em branco", "Discord"],
                  ].map(([char, name, code, visible, use]) => (
                    <tr key={code} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b font-mono">{char}</td>
                      <td className="px-4 py-2 border-b">{name}</td>
                      <td className="px-4 py-2 border-b font-mono text-blue-700">{code}</td>
                      <td className="px-4 py-2 border-b">{visible}</td>
                      <td className="px-4 py-2 border-b text-gray-600">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            PROBLEMAS COMUNS
        ═══════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Por que o espaço invisível <span className="text-blue-600">às vezes não funciona</span>
            </h2>
            <div className="space-y-4 mt-8">
              {[
                {
                  problem: "O app rejeita o caractere",
                  fix: "Tente um caractere diferente no gerador — se o U+3164 falhar, teste o U+2800 ou o U+00A0. Cada plataforma filtra caracteres diferentes.",
                },
                {
                  problem: "O nick fica visível com um quadrado ou símbolo",
                  fix: "A fonte do dispositivo não tem esse caractere. Troque para o Hangul Filler ou NBSP, que têm o melhor suporte de fonte.",
                },
                {
                  problem: "Funcionava antes e parou",
                  fix: "A plataforma atualizou a validação. Teste outro caractere — dificilmente todos são bloqueados ao mesmo tempo.",
                },
                {
                  problem: "Colei, mas some ao salvar",
                  fix: "Alguns campos fazem uma segunda checagem depois do envio. O espaço sem quebra (U+00A0) costuma passar melhor nesse caso.",
                },
              ].map((item) => (
                <div key={item.problem} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                  <div className="bg-red-50 border-b border-red-100 px-5 py-3">
                    <h3 className="text-sm font-semibold text-red-800">{item.problem}</h3>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-sm text-gray-700">{item.fix}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════
            FAQ
        ═══════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Perguntas Frequentes
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Dúvidas comuns sobre espaço invisível, como usar em nicks e
                por que às vezes para de funcionar — atualizado para 2026.
              </p>
            </div>

            <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl">
              {[
                {
                  q: "O que é espaço invisível?",
                  a: "É um caractere Unicode que ocupa espaço no texto, mas não aparece na tela. Diferente do espaço comum, ele é aceito como caractere válido pela maioria dos apps e jogos.",
                },
                {
                  q: "Como copiar espaço invisível?",
                  a: "Toque em um dos botões do gerador nesta página para copiar. Depois é só colar no campo desejado — nick, bio ou mensagem.",
                },
                {
                  q: "Qual espaço invisível funciona no Free Fire?",
                  a: "O Hangul Filler (U+3164) é o mais aceito para nick invisível no Free Fire, já que o jogo bloqueia o espaço comum mas reconhece esse caractere.",
                },
                {
                  q: "Funciona no WhatsApp?",
                  a: "Sim. O WhatsApp bloqueia mensagens só com espaço comum, mas aceita o espaço invisível, permitindo enviar uma mensagem que parece vazia.",
                },
                {
                  q: "É seguro usar em jogos e redes sociais?",
                  a: "Sim. É apenas um caractere Unicode padrão usado para formatação — não viola os termos de uso da maioria das plataformas.",
                },
                {
                  q: "Por que não funcionou no meu app?",
                  a: "A plataforma pode filtrar esse caractere específico. Teste outro tipo no gerador, como o Hangul Filler ou o espaço sem quebra.",
                },
                {
                  q: "Funciona no iPhone?",
                  a: "Sim, o caractere copiado aqui pode ser colado em qualquer app do iPhone, incluindo iMessage.",
                },
                {
                  q: "Qual a diferença entre espaço invisível e espaço normal?",
                  a: "O espaço normal é removido por muitos formulários quando usado sozinho. O espaço invisível é um caractere Unicode diferente e passa pela validação sem ser removido.",
                },
                {
                  q: "Letra invisível é a mesma coisa que espaço invisível?",
                  a: "Sim. Letra invisível, nome invisível, texto invisível e símbolo invisível são termos diferentes usados para o mesmo tipo de caractere Unicode gerado nesta página.",
                },
                {
                  q: "Como fazer um nome invisível no Instagram?",
                  a: "Copie o espaço invisível no gerador acima, abra o Instagram, edite o nome ou o destaque, apague o texto atual e cole o caractere no lugar. Salve para deixar o nome em branco.",
                },
                {
                  q: "Como colocar espaço em branco em um formulário?",
                  a: "Copie um espaço invisível e cole no campo obrigatório. O sistema recebe um caractere válido, então o formulário aceita o envio mesmo com o campo aparentando estar vazio.",
                },
              ].map((item, i, arr) => (
                <details
                  key={item.q}
                  className={`group ${i < arr.length - 1 ? "border-b border-slate-700 pb-4" : ""}`}
                >
                  <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                    <h3 className="text-sm md:text-base">{item.q}</h3>
                    <span className="transition-transform group-open:rotate-180 ml-3 flex-shrink-0">▼</span>
                  </summary>
                  <p className="mt-4 text-slate-400 border-t border-slate-700 pt-3 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </section>

      <InvisibleFooter />
    </main>
  );
}