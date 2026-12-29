/* =========================================================
   CONTENUTI DEL SITO — modifica solo questo file
   ---------------------------------------------------------
   media.type:
     "image"       -> { type:"image", src:"assets/media/folks/01.jpg", caption, span, ratio? }
     "video"       -> { type:"video", src:"assets/media/folks/reel.mp4", poster?, caption, span, ratio? }
     "placeholder" -> blocco grafico temporaneo (glyph, tone, ratio)
   span:  "full" | "wide" (8/12) | "half" (6/12) | "third" (4/12) | "narrow" (4/12, allineato a destra)
   tone:  "paper" | "ink" | "red" | "yellow" | "blue" | "navy" | "sky"
   accent del progetto (colore sezione): "navy" | "mono" | "sky" | "red" | "yellow" | "blue"
   tools: ["premiere","elevenlabs","claude", ...] -> tag strumenti accanto alla didascalia
   controls: true -> video con audio e comandi (niente autoplay)
   autoplay: true (con controls) -> parte da solo, muto e in loop, con i comandi
   le immagini si ingrandiscono al click (lightbox); i video restano grandi
   fit: "contain" -> immagine intera su fondo neutro (es. PNG scontornati)
   chapters: [{ key, title:[riga1,riga2], text, tags, media:[...] }]  (opzionale,
             al posto di "media"). { type:"label", text, note, accent? } = divisore Before/After
   ========================================================= */

window.SITE = {
  name: "Andrea Roveroni",
  role: "Product & Graphic Designer",
  location: "Milano, IT",
  timezone: "Europe/Rome",
  email: "a.roveroni@hotmail.com",
  socials: [],
  intro:
    "Product Designer by background, Graphic Designer by choice. I work across branding, AI motion, communication and merch design for projects in the Web3 space. Working on three very different products taught me to listen first, adapting the way each one speaks and creating content that stays true to its own identity.",
  services: ["Branding", "AI Motion", "Communication", "Merch Design", "Product Design"],
  clients: ["Folks Finance", "Onlend", "Wield Money"]
};

window.PROJECTS = [
  {
    id: "folks-finance",
    title: "Folks Finance",
    lines: ["Folks", "Finance"],
    year: "2022—Today",
    client: "Folks Finance",
    role: "Lead Designer, Brand, Motion, Social",
    deliverables: "Rebranding, campaigns, meme communication, NFT Founder Pass",
    accent: "navy",
    summary:
      "Folks Finance started as the leading DeFi protocol on Algorand and grew into a multichain DeFi hub. Its hub-and-spoke model lets people access liquidity across multiple blockchains from one simple app, hiding the complexity of cross-chain interactions.",
    tags: ["Rebranding", "DeFi", "Meme Marketing", "Web3 Community", "NFT", "Art Direction"],
    cover: { type: "image", src: "assets/media/folks/goes-live.webp", ratio: "16/9" },
    chapters: [
      {
        key: "Rebranding",
        title: ["Re—", "brand"],
        text:
          "When I took over design decisions, I rebuilt the visual language from the ground up: a new mark, a darker and more premium palette, cinematic 3D key visuals instead of flat stock icons.",
        tags: ["Rebranding", "Brand System", "3D Key Visuals"],
        media: [
          { type: "label", text: "Before", note: "Inherited brand, flat icons, loud gradients, crowded layouts" },
          { type: "image", src: "assets/media/folks/old-galgo-bounty.png", ratio: "16/9", span: "half", caption: "gAlgo bullish bounty 2.0" },
          { type: "image", src: "assets/media/folks/old-leveraged-governance.jpg", ratio: "16/9", span: "half", caption: "Leveraged Governance on V2" },
          { type: "image", src: "assets/media/folks/old-galgo3-highlights.webp", ratio: "16/9", span: "half", caption: "gALGO3 highlights" },
          { type: "image", src: "assets/media/folks/old-liquid-governance.png", ratio: "16/9", span: "half", caption: "Algo Liquid Governance 2.0" },
          { type: "label", text: "After", note: "New mark, dark premium palette, cinematic 3D", accent: true },
          { type: "image", src: "assets/media/folks/global-payments.webp", ratio: "16/9", span: "half", caption: "Global payments, stablecoins key visual" },
          { type: "image", src: "assets/media/folks/fee-token.webp", ratio: "16/9", span: "half", caption: "Fee payment token, feature announcement" },
          { type: "image", src: "assets/media/folks/points.webp", ratio: "16/9", span: "half", caption: "Points program, 3D product visual" },
          { type: "image", src: "assets/media/folks/algo-coins.webp", ratio: "16/9", span: "half", caption: "ALGO, 3D coin key visual" }
        ]
      },
      {
        key: "Meme-driven",
        title: ["Meme", "driven"],
        text:
          "A DeFi protocol that talks like its community. Pop-culture remixes, film-title parodies and meme formats turn product updates like points, airdrops and partnerships into content people actually share.",
        tags: ["Meme Marketing", "Web3 Community", "Social Content"],
        layout: "row",
        media: [
          { type: "image", src: "assets/media/folks/meme-folks-points-2.webp", ratio: "16/9", span: "full", caption: "Folks Points 2, season launch" },
          { type: "image", src: "assets/media/folks/meme-monad-rush.webp", ratio: "16/9", span: "half", caption: "Monad Rush, partner campaign" },
          { type: "image", src: "assets/media/folks/meme-retrodrop-2.webp", ratio: "16/9", span: "half", caption: "Algo App Retrodrop, Part II" },
          { type: "image", src: "assets/media/folks/meme-discobolus.webp", ratio: "1.15/1", span: "wide", caption: "Discobolus, the FOLKS throw" },
          { type: "image", src: "assets/media/folks/meme-we-happy.webp", ratio: "1150/2000", span: "third", caption: "“We happy?”, token distribution" }
        ]
      },
      {
        key: "Founder Pass",
        title: ["Founder", "Pass"],
        text:
          "An NFT pass for the earliest supporters, designed as a collectible trading card in three rarities, Common, Exclusive and Legendary, then launched through the same meme-first storytelling.",
        tags: ["NFT", "Collectible Design", "Meme Marketing"],
        layout: "row",
        media: [
          { type: "image", src: "assets/media/folks/pass-dumbledore.webp", ratio: "2000/1068", span: "full", caption: "Founder Pass, reveal teaser" },
          { type: "image", src: "assets/media/folks/pass-wick.webp", ratio: "16/9", span: "half", caption: "Founder Pass, “Legendary”" },
          { type: "image", src: "assets/media/folks/pass-wolf.webp", ratio: "16/9", span: "half", caption: "Founder Pass, “Exclusive”" },
          { type: "image", src: "assets/media/folks/pass-card-common.png", ratio: "4/5", span: "third", fit: "contain", caption: "Card, Common" },
          { type: "image", src: "assets/media/folks/pass-card-exclusive.webp", ratio: "4/5", span: "third", fit: "contain", caption: "Card, Exclusive" },
          { type: "image", src: "assets/media/folks/pass-card-legendary.webp", ratio: "4/5", span: "third", fit: "contain", caption: "Card, Legendary" }
        ]
      },
      {
        key: "Video",
        title: ["Video"],
        text:
          "AI motion for token moments. Short, loopable clips generated and cut for social, made to land in the first second of the feed.",
        tags: ["AI Motion", "Video", "Social Content"],
        media: [
          { type: "video", src: "assets/media/folks/astronaut.mp4", poster: "assets/media/folks/astronaut-poster.jpg", ratio: "16/9", span: "full", controls: true, autoplay: true,
            caption: "$FOLKS, one small step, AI motion teaser", tools: ["higgsfield", "premiere"] }
        ]
      },
      {
        key: "Event",
        title: ["Event", "IRL"],
        text:
          "The same voice, off-screen. Roll-ups and standees for side events and conferences, built to be photographed and shared, so the meme keeps travelling after the party.",
        tags: ["Event Design", "Print", "Meme Marketing"],
        media: [
          { type: "image", src: "assets/media/folks/event-defiesta.webp", ratio: "1334/2000", span: "half", caption: "#DeFiesta, “I swear, I'm just here for work!” roll-up, with Pera" },
          { type: "image", src: "assets/media/folks/event-degen-espresso.jpg", ratio: "1081/1600", span: "half", caption: "“Degen espresso por favore”, event standee" }
        ]
      }
    ]
  },
  {
    id: "onlend",
    title: "Onlend",
    lines: ["On", "lend"],
    year: "2026",
    client: "Onlend",
    role: "AI Motion, Storytelling",
    deliverables: "Brand explainer video, AI voiceover",
    accent: "mono",
    summary:
      "Onlend is no-code infrastructure for building, launching and scaling onchain lending apps. Exchanges, fintechs, neobanks and institutions can set up their own fully configurable lending app, with their assets, risk parameters and compliance rules, in as little as ten minutes.",
    tags: ["AI Motion", "Storytelling", "Video", "Voiceover", "Lending"],
    cover: { type: "image", src: "assets/media/onlend/onlend-poster.jpg", ratio: "16/9" },
    chapters: [
      {
        key: "Video",
        title: ["Video"],
        text:
          "A 4,000-year story in under 90 seconds: from lending agreements carved into clay tablets to smart contracts. A black-and-white explainer that introduces Onlend, with an AI-generated voiceover. Then a product demo that walks through the platform step by step, from the first setup to a finished lending app.",
        tags: ["AI Motion", "Storytelling", "Product Demo", "Voiceover"],
        media: [
          { type: "video", src: "assets/media/onlend/onlend-video.mp4", poster: "assets/media/onlend/onlend-poster.jpg", ratio: "16/9", span: "full", controls: true,
            caption: "Onlend, brand explainer, 1:24 (sound on)", tools: ["premiere", "elevenlabs", "claude"] },
          { type: "video", src: "assets/media/onlend/onlend-demo.mp4", poster: "assets/media/onlend/onlend-demo-poster.jpg", ratio: "16/9", span: "full", controls: true,
            caption: "Onlend, product demo, 2:03 (sound on)", tools: ["figma", "claude", "elevenlabs"] }
        ]
      }
    ]
  },
  {
    id: "wield-money",
    title: "Wield Money",
    lines: ["Wield", "Money"],
    year: "2026",
    client: "Wield Money",
    role: "Social Design, Video, Communication",
    deliverables: "Social graphics, videos, communication, newsletters",
    accent: "sky",
    summary:
      "Wield Money is an app that brings crypto and fintech together. It helps people get the most out of their assets from one place, and spend them anywhere with VISA.",
    tags: ["Fintech", "Social Content", "Video Making", "Communication", "Newsletter"],
    cover: { type: "placeholder", glyph: "W", tone: "sky", ratio: "4/5" },
    chapters: [
      {
        key: "Social Ads",
        title: ["Social", "Ads"],
        text:
          "Minimal ads built to win attention in the feed. One simple image and one claim explain the product, with the subject in full colour standing out against a black-and-white background.",
        tags: ["Advertising", "Art Direction", "Social Content"],
        layout: "carousel",
        caption: "Wield Money, social ad series",
        tools: ["nanobanana", "photoshop", "illustrator"],
        media: [
          { type: "image", src: "assets/media/wield/ad-one-app.webp", ratio: "5/6", caption: "Five apps. Now one." },
          { type: "image", src: "assets/media/wield/ad-invisible.webp", ratio: "5/6", caption: "DeFi. Invisible." },
          { type: "image", src: "assets/media/wield/ad-intermediary.webp", ratio: "5/6", caption: "Send money. Dribble the intermediary." },
          { type: "image", src: "assets/media/wield/ad-everyone.webp", ratio: "5/6", caption: "DeFi. For everyone." }
        ]
      }
    ]
  }
];
