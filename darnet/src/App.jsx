import { useState, useEffect, useRef } from "react";
import {
  Building2, Home, Palmtree, Sofa, MapPin, BedDouble, Ruler, Heart,
  MessageCircle, Phone, Lock, Unlock, Search, Plus, X, ChevronLeft, ChevronRight,
  Send, Play, Camera, Video, Check, CheckCircle2, User, SlidersHorizontal,
  KeyRound, Info, ArrowRight, Clock, LogOut, Bot, Star, HelpCircle, Mail,
  ShieldCheck, RefreshCw
} from "lucide-react";

/* ============================================================
   DarNet — annonces immobilières entre particuliers en Tunisie
   Prototype de démonstration
   ============================================================ */

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' };

const TYPES = [
  { id: "appartement", label: "Appartement", Icon: Building2 },
  { id: "maison", label: "Maison", Icon: Home },
  { id: "villa", label: "Villa", Icon: Palmtree },
  { id: "studio", label: "Studio", Icon: Sofa },
];

const REPLIES = [
  "Bonjour ! Oui, le bien est toujours disponible. 😊",
  "Bien sûr, une visite est possible cette semaine. Quelles sont vos disponibilités ?",
  "Les charges sont comprises dans le prix affiché.",
  "Avec plaisir, je peux vous envoyer des photos supplémentaires si besoin.",
  "N'hésitez pas si vous avez d'autres questions !",
];

const SUGGESTIONS = [
  "Bonjour, le bien est-il toujours disponible ?",
  "Une visite est-elle possible ?",
  "Le prix est-il négociable ?",
];

const PALETTES = [
  { sky1: "#dde9e2", sky2: "#f4f1e8", b1: "#0e4038", b2: "#1d5a4c", win: "#e9b44c", winOff: "#f6f2e4", trim: "#f7f5ee", green: "#2f6d54", ground: "#cfc9b8" },
  { sky1: "#e3e8f0", sky2: "#f6f3ea", b1: "#1d3a52", b2: "#2c5470", win: "#f0c96b", winOff: "#eef0f2", trim: "#f4f4f0", green: "#3a7258", ground: "#d3ccbc" },
  { sky1: "#f0e6d8", sky2: "#f3efe4", b1: "#5a4632", b2: "#77604a", win: "#e9b44c", winOff: "#f7f1e2", trim: "#f6f2e8", green: "#4a7a54", ground: "#d8cfba" },
  { sky1: "#e2ece8", sky2: "#f2efe6", b1: "#264d44", b2: "#3c6b5e", win: "#edbf5e", winOff: "#f2efe2", trim: "#f5f3ec", green: "#356a4e", ground: "#cec8b6" },
];

const MARQUES = ["Samsung", "LG", "Beko", "Condor", "MontBlanc", "Newstar", "Orient", "Saba", "Bosch", "Whirlpool", "Brandt", "Sharp", "TCL", "Hisense", "Telefunken", "Focus", "Autre"];

const EQUIP_CATALOG = [
  { id: "clim", label: "Climatiseur", types: ["Split", "Multi-split", "Réversible (chaud/froid)", "Gainable", "Cassette", "Mobile", "Fenêtre"], marque: true },
  { id: "chauffage", label: "Chauffage", types: ["Électrique", "Central (chaudière)", "Gaz", "Climatisation réversible", "Pompe à chaleur", "Poêle à bois"], marque: false },
  { id: "four", label: "Four", types: ["Électrique", "À gaz", "Encastrable électrique", "Encastrable gaz", "Combiné micro-ondes"], marque: true },
  { id: "plaque", label: "Plaque de cuisson / gaz", types: ["Induction", "Vitrocéramique", "Gaz", "Électrique", "Mixte gaz-électrique"], marque: true },
  { id: "microondes", label: "Micro-ondes", types: null, marque: true },
  { id: "refrigerateur", label: "Réfrigérateur", types: ["Simple porte", "Combiné (congélateur bas)", "Double porte", "Américain (side-by-side)", "Mini-bar"], marque: true },
  { id: "lavelinge", label: "Machine à laver", types: ["Frontale (hublot)", "Top (ouverture dessus)", "Lavante-séchante"], marque: true },
  { id: "lavevaisselle", label: "Lave-vaisselle", types: ["Pose libre", "Encastrable", "Compact"], marque: true },
  { id: "tv", label: "Télévision", types: ["LED", "QLED", "OLED", "Smart TV"], marque: true },
  { id: "chauffeeau", label: "Chauffe-eau", types: ["Électrique", "À gaz", "Solaire", "Instantané"], marque: true },
];

const ETATS = [
  [1, "À rafraîchir", "Fonctionne mal ou très usé : réparation ou remplacement à prévoir."],
  [2, "État moyen", "Fonctionne, mais vieillissant, avec des défauts visibles."],
  [3, "Bon état", "Fonctionne bien, usure normale visible."],
  [4, "Très bon état", "Fonctionne parfaitement, légères traces d'usage."],
  [5, "Neuf ou quasi neuf", "Récent, aucune trace d'usage notable."],
];

const BOT_INTRO = "Aslema 👋 Je suis l'assistant DarNet. Posez-moi vos questions sur votre recherche : location, achat, annonces détaillées, compte, messagerie…";

function botReply(q) {
  const t = q.toLowerCase();
  const has = (...ws) => ws.some((w) => t.includes(w));
  if (has("bonjour", "salut", "aslema", "hello", "salam")) return "Aslema ! 😊 Comment puis-je vous aider dans votre recherche de logement ?";
  if (has("s+", "suite parentale", "suite")) return "En Tunisie, « S+2 » signifie un séjour + 2 chambres. Une suite parentale est une chambre avec sa propre salle d'eau. Ces détails figurent sur chaque fiche d'annonce, dans la section « Détail des chambres ».";
  if (has("déposer", "deposer", "publier", "vendre", "mettre en location", "annonce")) return "Pour déposer une annonce : créez un compte, cliquez sur « Déposer une annonce », puis suivez les 5 étapes du formulaire (caractéristiques, équipements avec leur état, détail des chambres, photos…). Plus vous détaillez, plus vous attirez les bons contacts !";
  if (has("compte", "inscri", "connexion", "connecter", "mot de passe")) return "Cliquez sur « Se connecter » en haut à droite : l'inscription se fait en 3 étapes sécurisées, avec un code de vérification à 6 chiffres envoyé par e-mail, puis la création de votre mot de passe.";
  if (has("contact", "message", "parler", "proprio", "propriétaire", "numéro", "numero", "téléphone", "telephone", "appeler")) return "Ouvrez une annonce puis cliquez sur « Envoyer un message » pour discuter directement avec le propriétaire via la messagerie du site. Il peut aussi partager son numéro de téléphone dans la conversation quand il le souhaite.";
  if (has("louer", "location", "locataire")) return "Pour louer : choisissez l'onglet « Louer » sur la page d'accueil, puis affinez avec les filtres (ville, budget en DT, superficie, chambres, meublé…). Les loyers vont d'environ 500 DT pour un studio à 3 000 DT et plus pour une villa.";
  if (has("acheter", "achat", "vente", "investi")) return "Pour acheter : onglet « Acheter », puis filtrez par ville, budget et type de bien. Astuce : sur les annonces de vente, vérifiez la mention « Titre bleu » (titre foncier en règle).";
  if (has("prix", "budget", "cher", "dinar", " dt")) return "Tous les prix sont en dinars tunisiens (DT). Utilisez « Prix min » et « Prix max » dans les filtres pour rester dans votre budget. Vous pouvez aussi négocier directement avec le propriétaire par message.";
  if (has("meublé", "meuble", "équip", "equip", "climatis", "frigo", "réfrig", "refrig", "four", "télé", "tele", "machine", "électro", "electro")) return "Les annonces meublées détaillent chaque équipement : type, marque et état noté sur 5 étoiles (climatiseur, four, réfrigérateur, TV, machine à laver…). Filtrez avec « Ameublement → Meublé » puis consultez la section « Équipements » de la fiche.";
  if (has("terrasse", "parking", "garage")) return "La terrasse et le parking sont précisés sur les fiches détaillées, avec leur superficie et souvent une photo. Vous pouvez aussi le demander au propriétaire par message.";
  if (has("photo", "vidéo", "video", "visite")) return "Chaque annonce peut contenir des photos et une vidéo de visite (l'icône « Vidéo visite » dans la galerie). Pour une visite réelle, convenez d'un rendez-vous avec le propriétaire via la messagerie.";
  if (has("carte", "maps", "adresse", "localis", "où se trouve", "ou se trouve")) return "Chaque fiche affiche la localisation du bien sur une carte. Sur le site final, ce sera une carte Google Maps interactive avec l'épingle exacte.";
  if (has("tunis", "marsa", "sousse", "sfax", "hammamet", "djerba", "ariana", "nabeul", "monastir", "bizerte", "sidi bou", "gammarth")) return "Bonne nouvelle : il y a des annonces dans plusieurs régions ! Tapez le nom de la ville ou du quartier dans la barre de recherche de la page d'accueil pour filtrer les résultats.";
  if (has("arnaque", "sécur", "secur", "confiance", "paiement", "avance")) return "Conseil DarNet : ne versez jamais d'argent avant d'avoir visité le bien et vérifié l'identité du propriétaire. Privilégiez les échanges via la messagerie du site, qui laissent une trace.";
  if (has("merci", "chokran", "choukran")) return "Avec plaisir ! 😊 Bonne recherche sur DarNet.";
  return "Bonne question ! Sur ce prototype, je peux vous renseigner sur : la recherche (louer / acheter), les filtres, les annonces détaillées, la création de compte sécurisée et la messagerie. Essayez par exemple : « Comment contacter un propriétaire ? »";
}

function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/* --------- Illustrations duotone (façades & pièces) --------- */

function Illustration({ seed = 1, variant = "ext", className = "" }) {
  const p = PALETTES[seed % PALETTES.length];
  const r = rng(seed * 7 + 3);

  const windows = (x, y, w, h, cols, rows, fill) => {
    const out = [];
    const cw = w / cols, ch = h / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const lit = r() > 0.55;
        out.push(
          <rect key={`${x}-${i}-${j}`} x={x + i * cw + cw * 0.18} y={y + j * ch + ch * 0.16}
            width={cw * 0.64} height={ch * 0.62} rx="1.5"
            fill={lit ? p.win : fill} opacity={lit ? 1 : 0.9} />
        );
      }
    }
    return out;
  };

  let scene = null;

  if (variant === "ext") {
    const h1 = 120 + r() * 70;
    const h2 = 90 + r() * 60;
    scene = (
      <>
        <rect x="30" y={250 - h1} width="150" height={h1} fill={p.b1} rx="3" />
        <rect x="30" y={244 - h1} width="150" height="8" fill={p.trim} rx="2" />
        {windows(38, 258 - h1, 134, h1 - 46, 4, Math.max(2, Math.round(h1 / 42)), p.winOff)}
        <rect x="88" y="216" width="30" height="34" rx="2" fill={p.win} />
        <rect x="200" y={250 - h2} width="120" height={h2} fill={p.b2} rx="3" />
        <rect x="200" y={244 - h2} width="120" height="8" fill={p.trim} rx="2" />
        {windows(206, 258 - h2, 108, h2 - 40, 3, Math.max(2, Math.round(h2 / 44)), p.winOff)}
        <circle cx="352" cy="212" r="26" fill={p.green} />
        <circle cx="336" cy="222" r="18" fill={p.green} opacity="0.85" />
        <rect x="348" y="228" width="7" height="24" fill={p.b1} rx="2" />
      </>
    );
  } else if (variant === "salon") {
    scene = (
      <>
        <rect x="52" y="52" width="120" height="110" rx="4" fill={p.winOff} stroke={p.b1} strokeWidth="6" />
        <line x1="112" y1="52" x2="112" y2="162" stroke={p.b1} strokeWidth="5" />
        <line x1="52" y1="107" x2="172" y2="107" stroke={p.b1} strokeWidth="5" />
        <rect x="210" y="70" width="64" height="80" rx="3" fill={p.trim} stroke={p.b2} strokeWidth="5" />
        <circle cx="242" cy="110" r="18" fill={p.win} />
        <rect x="90" y="182" width="200" height="44" rx="12" fill={p.b1} />
        <rect x="98" y="158" width="184" height="34" rx="12" fill={p.b2} />
        <rect x="100" y="222" width="12" height="16" fill={p.b1} />
        <rect x="268" y="222" width="12" height="16" fill={p.b1} />
        <ellipse cx="332" cy="196" rx="22" ry="26" fill={p.green} />
        <rect x="322" y="218" width="20" height="22" rx="3" fill={p.win} />
      </>
    );
  } else if (variant === "chambre") {
    scene = (
      <>
        <rect x="230" y="54" width="110" height="86" rx="4" fill={p.winOff} stroke={p.b1} strokeWidth="6" />
        <line x1="285" y1="54" x2="285" y2="140" stroke={p.b1} strokeWidth="5" />
        <rect x="60" y="150" width="210" height="66" rx="8" fill={p.b2} />
        <rect x="60" y="132" width="210" height="30" rx="8" fill={p.trim} />
        <rect x="72" y="118" width="64" height="26" rx="8" fill={p.winOff} />
        <rect x="50" y="104" width="14" height="112" rx="4" fill={p.b1} />
        <rect x="296" y="168" width="34" height="48" rx="4" fill={p.b1} />
        <circle cx="313" cy="158" r="13" fill={p.win} />
      </>
    );
  } else {
    scene = (
      <>
        <rect x="46" y="150" width="300" height="70" rx="6" fill={p.b1} />
        <rect x="46" y="142" width="300" height="12" rx="4" fill={p.trim} />
        <rect x="70" y="164" width="60" height="40" rx="3" fill={p.b2} />
        <rect x="150" y="164" width="60" height="40" rx="3" fill={p.b2} />
        <rect x="230" y="164" width="94" height="40" rx="3" fill={p.b2} />
        <rect x="120" y="60" width="150" height="34" rx="4" fill={p.b2} />
        <rect x="150" y="94" width="90" height="42" fill={p.trim} opacity="0.55" />
        <circle cx="76" cy="112" r="12" fill={p.winOff} stroke={p.b1} strokeWidth="4" />
        <circle cx="106" cy="112" r="12" fill={p.winOff} stroke={p.b1} strokeWidth="4" />
        <circle cx="316" cy="108" r="16" fill={p.green} />
        <rect x="308" y="120" width="16" height="18" rx="3" fill={p.win} />
      </>
    );
  }

  return (
    <svg viewBox="0 0 380 260" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id={`sky${seed}${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky1} />
          <stop offset="1" stopColor={p.sky2} />
        </linearGradient>
      </defs>
      <rect width="380" height="260" fill={`url(#sky${seed}${variant})`} />
      {variant === "ext" && <rect y="248" width="380" height="12" fill={p.ground} />}
      {variant !== "ext" && <rect y="226" width="380" height="34" fill={p.ground} opacity="0.7" />}
      {scene}
    </svg>
  );
}

/* --------- Skyline tunisienne en arrière-plan du héro --------- */

function SkylineTunis() {
  const arch = (x, baseY, w, h) =>
    `M${x} ${baseY} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z`;
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice"
      className="absolute bottom-0 left-0 w-full h-40 sm:h-56 pointer-events-none" aria-hidden="true">
      <circle cx="990" cy="64" r="46" fill="#e9b44c" opacity="0.22" />
      <g fill="#ffffff" opacity="0.1">
        <rect x="0" y="170" width="110" height="90" />
        <rect x="110" y="130" width="90" height="130" />
        <rect x="200" y="180" width="130" height="80" />
        <rect x="330" y="110" width="100" height="150" />
        <rect x="430" y="160" width="140" height="100" />
        <rect x="570" y="120" width="90" height="140" />
        <rect x="660" y="175" width="150" height="85" />
        <rect x="810" y="135" width="110" height="125" />
        <rect x="920" y="165" width="140" height="95" />
        <rect x="1060" y="120" width="140" height="140" />
      </g>
      <g fill="#ffffff" opacity="0.14">
        <path d="M121 130 a34 34 0 0 1 68 0 z" />
        <path d="M585 120 a30 30 0 0 1 60 0 z" />
        <path d="M835 135 a30 30 0 0 1 60 0 z" />
      </g>
      <g fill="#7fb8dd" opacity="0.45">
        <path d={arch(38, 260, 26, 52)} />
        <path d={arch(140, 260, 30, 60)} />
        <path d={arch(250, 260, 24, 48)} />
        <path d={arch(368, 260, 26, 54)} />
        <path d={arch(480, 260, 24, 50)} />
        <path d={arch(600, 260, 28, 56)} />
        <path d={arch(716, 260, 24, 48)} />
        <path d={arch(852, 260, 26, 52)} />
        <path d={arch(972, 260, 24, 50)} />
        <path d={arch(1112, 260, 28, 56)} />
      </g>
      <g fill="#022c22" opacity="0.5">
        <rect x="24" y="196" width="16" height="16" rx="2" />
        <rect x="70" y="196" width="16" height="16" rx="2" />
        <rect x="222" y="200" width="14" height="14" rx="2" />
        <rect x="292" y="200" width="14" height="14" rx="2" />
        <rect x="352" y="150" width="14" height="18" rx="2" />
        <rect x="392" y="150" width="14" height="18" rx="2" />
        <rect x="452" y="184" width="14" height="16" rx="2" />
        <rect x="520" y="184" width="14" height="16" rx="2" />
        <rect x="686" y="196" width="14" height="14" rx="2" />
        <rect x="762" y="196" width="14" height="14" rx="2" />
        <rect x="944" y="188" width="14" height="16" rx="2" />
        <rect x="1006" y="188" width="14" height="16" rx="2" />
        <rect x="1086" y="150" width="14" height="18" rx="2" />
        <rect x="1150" y="150" width="14" height="18" rx="2" />
      </g>
      <g stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.18" fill="none">
        <path d="M905 258 q6 -40 -2 -66" />
        <path d="M903 192 q-22 -14 -40 -8" />
        <path d="M903 192 q-8 -22 -22 -30" />
        <path d="M903 192 q4 -24 18 -32" />
        <path d="M903 192 q22 -12 40 -4" />
      </g>
    </svg>
  );
}

/* ------------------------- Données ------------------------- */

const SEED_LISTINGS = [
  {
    id: 1, transaction: "location", type: "appartement", titre: "S+2 lumineux avec terrasse vue mer",
    ville: "La Marsa", quartier: "Marsa Plage", adresse: "Rue Taïeb Mhiri", prix: 1450, surface: 95, pieces: 3, chambres: 2,
    etage: "3e avec ascenseur", meuble: false, posted: "il y a 2 jours",
    terrasse: { surfHab: 80, surfTer: 15, photo: null },
    amenities: ["Terrasse 15 m²", "Ascenseur", "Climatisation", "Proche TGM", "Cuisine équipée"],
    description: "Bel S+2 à deux pas de la plage de La Marsa et de la station TGM. Séjour lumineux ouvrant sur une grande terrasse avec vue mer, deux chambres climatisées au calme.",
    owner: { nom: "Ines K.", phone: "22 481 753", depuis: "mars 2025" }, phoneRevealed: false,
    pin: { x: 58, y: 40 },
  },
  {
    id: 2, transaction: "vente", type: "villa", titre: "Villa S+4 avec piscine et jardin",
    ville: "Gammarth", quartier: "Gammarth Supérieur", adresse: "Route Touristique", prix: 1850000, surface: 320, pieces: 6, chambres: 4,
    etage: "2 niveaux", meuble: false, posted: "il y a 5 jours",
    parking: { photo: null },
    amenities: ["Piscine", "Jardin 600 m²", "Titre bleu", "Double garage", "Climatisation centrale"],
    description: "Superbe villa sur deux niveaux à Gammarth Supérieur, à quelques minutes des plages et des hôtels. Grand séjour avec cheminée, cuisine équipée, jardin paysager avec piscine.",
    owner: { nom: "Mehdi T.", phone: "98 210 645", depuis: "janvier 2024" }, phoneRevealed: false,
    pin: { x: 32, y: 55 },
  },
  {
    id: 3, transaction: "location", type: "studio", titre: "Studio meublé refait à neuf, centre-ville",
    ville: "Tunis", quartier: "Lafayette", adresse: "Rue de Palestine", prix: 580, surface: 28, pieces: 1, chambres: 0,
    etage: "2e sans ascenseur", meuble: true, posted: "il y a 1 jour",
    amenities: ["Meublé", "Climatisation", "Fibre", "Proche métro"],
    description: "Studio fonctionnel entièrement meublé au coeur de Lafayette, idéal étudiant ou jeune actif. À quelques minutes de l'avenue Habib Bourguiba et du métro.",
    equipements: [
      { label: "Climatiseur", type: "Split", marque: "Condor", etat: 3 },
      { label: "Réfrigérateur", type: "Combiné (congélateur bas)", marque: "MontBlanc", etat: 3 },
      { label: "Plaque de cuisson / gaz", type: "Électrique", marque: "Newstar", etat: 3 },
      { label: "Micro-ondes", type: null, marque: "Orient", etat: 3 },
      { label: "Télévision", type: "LED", marque: "Telefunken", etat: 3 },
      { label: "Chauffe-eau", type: "Électrique", marque: "Saba", etat: 3 },
    ],
    chambresDetails: [
      { label: "Pièce principale", suite: false, lit: "Lit double", armoire: "Encastrée", bureau: true, chaises: 1, etat: 3 },
    ],
    owner: { nom: "Sami B.", phone: "55 934 128", depuis: "septembre 2025" }, phoneRevealed: false,
    pin: { x: 70, y: 30 },
  },
  {
    id: 4, transaction: "vente", type: "appartement", titre: "S+3 haut standing aux Berges du Lac",
    ville: "Tunis", quartier: "Les Berges du Lac 2", adresse: "Rue du Lac de Constance", prix: 585000, surface: 145, pieces: 4, chambres: 3,
    etage: "5e avec ascenseur", meuble: false, posted: "il y a 4 jours",
    parking: { photo: null },
    amenities: ["Titre bleu", "Résidence gardée", "2 parkings sous-sol", "Climatisation centrale", "Ascenseur"],
    description: "Appartement haut standing dans une résidence gardée du Lac 2. Triple exposition, finitions soignées, à proximité des ambassades, écoles et commerces.",
    owner: { nom: "Yosra M.", phone: "29 764 310", depuis: "juin 2024" }, phoneRevealed: false,
    pin: { x: 45, y: 62 },
  },
  {
    id: 5, transaction: "location", type: "maison", titre: "Maison S+3 avec garage, quartier calme",
    ville: "Sousse", quartier: "Sahloul", adresse: "Avenue Yasser Arafat", prix: 980, surface: 140, pieces: 4, chambres: 3,
    etage: "2 niveaux", meuble: false, posted: "il y a 3 jours",
    amenities: ["Garage", "Terrasse", "Chauffage central", "Proche cliniques"],
    description: "Maison familiale sur deux niveaux à Sahloul, quartier calme et bien desservi. Trois vraies chambres, terrasse ensoleillée, garage fermé.",
    owner: { nom: "Khaled J.", phone: "23 508 971", depuis: "février 2025" }, phoneRevealed: false,
    pin: { x: 25, y: 42 },
  },
  {
    id: 6, transaction: "vente", type: "appartement", titre: "S+2 neuf dans résidence récente",
    ville: "Ariana", quartier: "Ennasr 2", adresse: "Avenue principale Ennasr", prix: 395000, surface: 105, pieces: 3, chambres: 2,
    etage: "4e avec ascenseur", meuble: false, posted: "il y a 6 jours",
    amenities: ["Titre bleu", "Neuf, jamais habité", "Ascenseur", "Parking", "Cuisine équipée"],
    description: "S+2 neuf dans une résidence récente à Ennasr 2, livrable immédiatement. Belles finitions, cuisine équipée, proche commerces et transports.",
    owner: { nom: "Amine G.", phone: "52 147 809", depuis: "novembre 2024" }, phoneRevealed: false,
    pin: { x: 62, y: 58 },
  },
  {
    id: 7, transaction: "location", type: "villa", titre: "Villa meublée avec piscine, proche plage",
    ville: "Hammamet", quartier: "Hammamet Nord", adresse: "Route Touristique", prix: 2800, surface: 220, pieces: 5, chambres: 4,
    etage: "2 niveaux", meuble: true, posted: "il y a 1 semaine",
    terrasse: { surfHab: 180, surfTer: 40, photo: null },
    parking: { photo: null },
    amenities: ["Meublé", "Piscine", "Jardin", "Climatisation", "À 300 m de la plage"],
    description: "Villa meublée avec goût à Hammamet Nord, piscine privée et jardin arboré. À 300 mètres de la plage, idéale pour une location à l'année.",
    equipements: [
      { label: "Climatiseur", type: "Réversible (chaud/froid)", marque: "LG", etat: 4 },
      { label: "Chauffage", type: "Climatisation réversible", marque: null, etat: 4 },
      { label: "Four", type: "Encastrable électrique", marque: "MontBlanc", etat: 4 },
      { label: "Plaque de cuisson / gaz", type: "Gaz", marque: "Beko", etat: 4 },
      { label: "Réfrigérateur", type: "Combiné (congélateur bas)", marque: "Samsung", etat: 5 },
      { label: "Machine à laver", type: "Frontale (hublot)", marque: "LG", etat: 4 },
      { label: "Télévision", type: "Smart TV", marque: "Samsung", etat: 5 },
      { label: "Micro-ondes", type: null, marque: "Sharp", etat: 4 },
      { label: "Chauffe-eau", type: "Solaire", marque: null, etat: 4 },
    ],
    chambresDetails: [
      { label: "Chambre 1", suite: true, lit: "Lit double", armoire: "Encastrée", bureau: false, chaises: 0, etat: 4 },
      { label: "Chambre 2", suite: false, lit: "Lit double", armoire: "Indépendante", bureau: true, chaises: 1, etat: 4 },
      { label: "Chambre 3", suite: false, lit: "Deux lits simples", armoire: "Encastrée", bureau: true, chaises: 2, etat: 4 },
      { label: "Chambre 4", suite: false, lit: "Lit simple", armoire: "Indépendante", bureau: false, chaises: 0, etat: 3 },
    ],
    owner: { nom: "Leila A.", phone: "97 615 284", depuis: "avril 2024" }, phoneRevealed: false,
    pin: { x: 78, y: 66 },
  },
  {
    id: 8, transaction: "vente", type: "studio", titre: "Studio idéal investissement, proche facultés",
    ville: "Sfax", quartier: "Route Gremda", adresse: "Route Gremda km 2", prix: 98000, surface: 34, pieces: 1, chambres: 0,
    etage: "1er", meuble: true, posted: "il y a 2 semaines",
    amenities: ["Titre bleu", "Meublé", "Locataire en place", "Rentabilité 4,7 %"],
    description: "Studio meublé actuellement loué 380 DT par mois, proche des facultés. Immeuble bien entretenu, idéal premier investissement locatif.",
    equipements: [
      { label: "Télévision", type: "LED", marque: "Condor", etat: 3 },
      { label: "Réfrigérateur", type: "Simple porte", marque: "Orient", etat: 3 },
      { label: "Plaque de cuisson / gaz", type: "Gaz", marque: "Newstar", etat: 3 },
    ],
    chambresDetails: [
      { label: "Pièce principale", suite: false, lit: "Lit simple", armoire: "Indépendante", bureau: true, chaises: 1, etat: 3 },
    ],
    owner: { nom: "Fares H.", phone: "21 390 456", depuis: "août 2025" }, phoneRevealed: false,
    pin: { x: 50, y: 25 },
  },
  {
    id: 9, transaction: "location", type: "appartement", titre: "S+1 de charme à Sidi Bou Saïd",
    ville: "Sidi Bou Saïd", quartier: "Village", adresse: "Rue Habib Thameur", prix: 850, surface: 55, pieces: 2, chambres: 1,
    etage: "1er", meuble: false, posted: "il y a 8 jours",
    amenities: ["Vue mer", "Proche TGM", "Terrasse commune", "Cachet traditionnel"],
    description: "S+1 plein de charme au coeur du village de Sidi Bou Saïd, murs blancs et bleus typiques. Vue mer depuis la terrasse commune, station TGM à pied.",
    owner: { nom: "Rim C.", phone: "50 872 316", depuis: "octobre 2025" }, phoneRevealed: false,
    pin: { x: 40, y: 72 },
  },
];

/* ------------------------- Helpers ------------------------- */

const eur = (n) => new Intl.NumberFormat("fr-FR").format(n);
const priceLabel = (l) => (l.transaction === "location" ? `${eur(l.prix)} DT /mois` : `${eur(l.prix)} DT`);
const typeLabel = (id) => TYPES.find((t) => t.id === id)?.label || id;
const maskPhone = (p) => p.slice(0, 2) + " ••• •••";
const now = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
const initials = (nom) => nom.split(" ").map((s) => s[0]).join("").toUpperCase();

/* ---------------------- Petits composants ---------------------- */

function TransacBadge({ transaction }) {
  const loc = transaction === "location";
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${loc ? "bg-emerald-900 text-emerald-50" : "bg-amber-400 text-emerald-950"}`}>
      {loc ? "À louer" : "À vendre"}
    </span>
  );
}

function Spec({ Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-stone-600">
      <Icon size={15} className="text-emerald-800" /> {children}
    </span>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

const inputCls = "w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600";

function OuiNon({ value, onChange }) {
  return (
    <div className="inline-flex rounded-xl bg-stone-100 p-1">
      {[[true, "Oui"], [false, "Non"]].map(([v, lab]) => (
        <button key={lab} onClick={() => onChange(v)}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold focus:outline-none ${value === v ? "bg-emerald-950 text-white shadow" : "text-stone-600 hover:text-emerald-950"}`}>
          {lab}
        </button>
      ))}
    </div>
  );
}

function Etoiles({ value = 0, onChange, size = 18 }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) =>
        onChange ? (
          <button key={i} onClick={() => onChange(i)} title={ETATS[i - 1][1]} className="focus:outline-none">
            <Star size={size} className={i <= value ? "text-amber-400 fill-amber-400" : "text-stone-300"} />
          </button>
        ) : (
          <Star key={i} size={size} className={i <= value ? "text-amber-400 fill-amber-400" : "text-stone-300"} />
        )
      )}
    </span>
  );
}

function AideEtat() {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-block">
      <button onClick={() => setOpen(!open)} title="Que signifient les étoiles ?"
        className="text-stone-400 hover:text-emerald-800 focus:outline-none align-middle">
        <HelpCircle size={15} />
      </button>
      {open && (
        <span className="absolute z-30 bottom-full right-0 mb-2 w-64 bg-white border border-stone-200 rounded-xl shadow-xl p-3 block text-left">
          <span className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-emerald-950">Échelle d'état</span>
            <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-stone-600"><X size={13} /></button>
          </span>
          {[...ETATS].reverse().map(([n, titre, desc]) => (
            <span key={n} className="block text-[11px] leading-snug text-stone-600 mb-1.5">
              <b className="text-emerald-950">{n} ★ {titre}</b> — {desc}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

function FakeMap({ pin, tall = false }) {
  return (
    <div className={`relative w-full ${tall ? "h-64" : "h-44"} rounded-2xl overflow-hidden border border-stone-200`}>
      <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <rect width="100" height="80" fill="#eef0e9" />
        <path d="M0 62 Q 30 52 55 60 T 100 55 L 100 80 L 0 80 Z" fill="#cfe3ef" />
        <ellipse cx="20" cy="22" rx="14" ry="10" fill="#d7e6d2" />
        <ellipse cx="82" cy="18" rx="10" ry="8" fill="#d7e6d2" />
        {[14, 30, 46, 62, 78].map((x) => (
          <line key={x} x1={x} y1="0" x2={x + 8} y2="80" stroke="#ffffff" strokeWidth="2.4" />
        ))}
        {[16, 34, 50].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y + 4} stroke="#ffffff" strokeWidth="2" />
        ))}
        <line x1="0" y1="40" x2="100" y2="34" stroke="#f5d98f" strokeWidth="3" />
      </svg>
      <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
        <div className="w-9 h-9 rounded-full bg-amber-400 border-4 border-white shadow-lg flex items-center justify-center">
          <MapPin size={16} className="text-emerald-950" />
        </div>
      </div>
      <span className="absolute bottom-2 left-2 text-[11px] bg-white/85 backdrop-blur px-2 py-1 rounded-md text-stone-500">
        Aperçu — Google Maps interactif sur le site final
      </span>
    </div>
  );
}

function PhotoOne({ label, value, onChange }) {
  const ref = useRef(null);
  return (
    <div>
      <input ref={ref} type="file" accept="image/*" className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];
          if (!file) return;
          const r = new FileReader();
          r.onload = (ev) => onChange(ev.target.result);
          r.readAsDataURL(file);
          e.target.value = "";
        }} />
      {value ? (
        <div className="relative h-24 w-36 rounded-xl overflow-hidden border border-stone-200">
          <img src={value} alt={label} className="w-full h-full object-cover" />
          <button onClick={() => onChange(null)}
            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center text-stone-600 hover:text-red-600 focus:outline-none">
            <X size={13} />
          </button>
        </div>
      ) : (
        <button onClick={() => ref.current?.click()}
          className="h-24 w-36 rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-600 text-stone-500 hover:text-emerald-800 flex flex-col items-center justify-center gap-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600">
          <Camera size={16} /> {label}
        </button>
      )}
    </div>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-emerald-950 text-emerald-50 px-4 py-2.5 rounded-xl shadow-xl text-sm flex items-center gap-2">
      <Check size={16} className="text-amber-400" /> {toast}
    </div>
  );
}

/* ------------------------- Header ------------------------- */

function Header({ user, msgCount, go, onAuth, onLogout }) {
  return (
    <header className="sticky top-0 z-40 bg-stone-50/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <button onClick={() => go("home")} className="flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-lg px-1">
          <span className="w-9 h-9 rounded-xl bg-emerald-950 flex items-center justify-center">
            <KeyRound size={18} className="text-amber-400" />
          </span>
          <span style={SERIF} className="text-xl font-bold text-emerald-950">
            Dar<span className="text-amber-500 italic">Net</span>
          </span>
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => go("messages")}
            className="relative p-2.5 rounded-xl hover:bg-stone-200 text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            title="Messages">
            <MessageCircle size={20} />
            {msgCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-bold flex items-center justify-center">
                {msgCount}
              </span>
            )}
          </button>
          <button onClick={() => go("post")}
            className="hidden sm:inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600">
            <Plus size={16} /> Déposer une annonce
          </button>
          {user ? (
            <div className="flex items-center gap-1.5">
              <span className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-50 text-sm">
                <span className="w-6 h-6 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-bold flex items-center justify-center">{initials(user.name)}</span>
                {user.name.split(" ")[0]}
              </span>
              <button onClick={onLogout} title="Se déconnecter"
                className="p-2.5 rounded-xl hover:bg-stone-200 text-stone-500 focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button onClick={onAuth}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-950 px-3 py-2.5 rounded-xl hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-600">
              <User size={16} /> <span className="hidden sm:inline">Se connecter</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

/* ------------------------- Carte annonce ------------------------- */

function ListingCard({ l, onOpen, fav, toggleFav }) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
      onClick={() => onOpen(l.id)}>
      <div className="relative h-44">
        {l.photosData && l.photosData.length > 0 ? (
          <img src={l.photosData[0]} alt={l.titre} className="w-full h-full object-cover" />
        ) : (
          <Illustration seed={l.id} variant="ext" className="w-full h-full" />
        )}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <TransacBadge transaction={l.transaction} />
          {l.isNew && <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white text-emerald-900">Nouveau</span>}
        </div>
        <button onClick={(e) => { e.stopPropagation(); toggleFav(l.id); }}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center hover:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
          title="Ajouter aux favoris">
          <Heart size={17} className={fav ? "text-amber-500 fill-amber-500" : "text-stone-500"} />
        </button>
      </div>
      <div className="p-4">
        <p style={SERIF} className="text-lg font-bold text-emerald-950">{priceLabel(l)}</p>
        <h3 className="text-sm font-semibold text-stone-800 mt-0.5 line-clamp-1">{l.titre}</h3>
        <p className="text-sm text-stone-500 flex items-center gap-1 mt-0.5">
          <MapPin size={13} /> {l.ville} · {l.quartier}
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3 pt-3 border-t border-stone-100">
          <Spec Icon={Ruler}>{l.surface} m²</Spec>
          {l.chambres > 0 && <Spec Icon={BedDouble}>S+{l.chambres}</Spec>}
          <Spec Icon={Sofa}>{l.meuble ? "Meublé" : "Non meublé"}</Spec>
        </div>
      </div>
    </article>
  );
}

/* ------------------------- Accueil ------------------------- */

function HomeView({ listings, filters, setFilters, onOpen, favs, toggleFav, go }) {
  const resultsRef = useRef(null);
  const set = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  const filtered = listings.filter((l) => {
    if (filters.mode !== "tous" && l.transaction !== filters.mode) return false;
    if (filters.type !== "tous" && l.type !== filters.type) return false;
    if (filters.ville && !(l.ville + " " + l.quartier).toLowerCase().includes(filters.ville.toLowerCase())) return false;
    if (filters.prixMin && l.prix < Number(filters.prixMin)) return false;
    if (filters.prixMax && l.prix > Number(filters.prixMax)) return false;
    if (filters.surfMin && l.surface < Number(filters.surfMin)) return false;
    if (filters.surfMax && l.surface > Number(filters.surfMax)) return false;
    if (filters.chambres !== "tous" && l.chambres < Number(filters.chambres)) return false;
    if (filters.meuble === "meuble" && !l.meuble) return false;
    if (filters.meuble === "non" && l.meuble) return false;
    return true;
  }).sort((a, b) => {
    if (filters.sort === "prixAsc") return a.prix - b.prix;
    if (filters.sort === "prixDesc") return b.prix - a.prix;
    if (filters.sort === "surface") return b.surface - a.surface;
    return b.id - a.id;
  });

  const reset = () => setFilters((f) => ({ ...f, type: "tous", ville: "", prixMin: "", prixMax: "", surfMin: "", surfMax: "", chambres: "tous", meuble: "tous" }));

  return (
    <div>
      {/* Héro */}
      <section className="relative overflow-hidden bg-emerald-950 text-emerald-50">
        <SkylineTunis />
        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-12 pb-28 sm:pt-16 sm:pb-36">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">Entre particuliers, sans intermédiaire</p>
          <h1 style={SERIF} className="text-4xl sm:text-5xl font-bold leading-tight max-w-2xl">
            Le bon toit, <span className="italic text-amber-400">en direct</span> avec son propriétaire.
          </h1>
          <p className="mt-4 text-emerald-100/85 max-w-xl text-sm sm:text-base">
            Appartements, maisons, villas et studios — à louer ou à vendre, de Tunis à Djerba. Discutez directement avec le propriétaire, en toute simplicité.
          </p>
        </div>
      </section>

      {/* Barre de recherche */}
      <div className="max-w-6xl mx-auto px-4 -mt-14 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-stone-200 p-4 sm:p-5">
          <div className="inline-flex rounded-xl bg-stone-100 p-1 mb-4">
            {[["location", "Louer"], ["vente", "Acheter"], ["tous", "Tout"]].map(([v, lab]) => (
              <button key={v} onClick={() => set("mode", v)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 ${filters.mode === v ? "bg-emerald-950 text-white shadow" : "text-stone-600 hover:text-emerald-950"}`}>
                {lab}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="col-span-2 lg:col-span-2">
              <Field label="Ville ou quartier">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input className={inputCls + " pl-9"} placeholder="La Marsa, Ennasr, Sahloul…"
                    value={filters.ville} onChange={(e) => set("ville", e.target.value)} />
                </div>
              </Field>
            </div>
            <Field label="Type de bien">
              <select className={inputCls} value={filters.type} onChange={(e) => set("type", e.target.value)}>
                <option value="tous">Tous</option>
                {TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </Field>
            <Field label="Budget max (DT)">
              <input type="number" min="0" className={inputCls} placeholder={filters.mode === "vente" ? "400 000" : "1 200"}
                value={filters.prixMax} onChange={(e) => set("prixMax", e.target.value)} />
            </Field>
            <div className="flex items-end">
              <button onClick={() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-950 hover:bg-emerald-900 text-white font-semibold text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400">
                <Search size={16} /> Rechercher
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comment ça marche */}
      <section className="max-w-6xl mx-auto px-4 mt-12">
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { Icon: User, t: "1 · Créez votre compte", d: "Inscription sécurisée avec vérification de votre e-mail, en une minute." },
            { Icon: Camera, t: "2 · Publiez ou explorez", d: "Photos, vidéo, carte, équipements détaillés : l'annonce dit tout." },
            { Icon: MessageCircle, t: "3 · Discutez et concluez", d: "Messagerie intégrée pour échanger directement avec le propriétaire." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="flex gap-3 bg-white border border-stone-200 rounded-2xl p-4">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-emerald-950 flex items-center justify-center">
                <Icon size={18} className="text-amber-400" />
              </span>
              <div>
                <p className="text-sm font-bold text-emerald-950">{t}</p>
                <p className="text-xs text-stone-500 mt-0.5">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filtres + résultats */}
      <section ref={resultsRef} className="max-w-6xl mx-auto px-4 mt-12 pb-16 scroll-mt-20">
        <div className="flex items-center gap-2 mb-3 text-stone-500 text-xs font-semibold uppercase tracking-wider">
          <SlidersHorizontal size={14} /> Affiner
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 bg-white border border-stone-200 rounded-2xl p-4">
          <Field label="Prix min (DT)">
            <input type="number" min="0" className={inputCls} placeholder="0" value={filters.prixMin} onChange={(e) => set("prixMin", e.target.value)} />
          </Field>
          <Field label="Prix max (DT)">
            <input type="number" min="0" className={inputCls} placeholder="—" value={filters.prixMax} onChange={(e) => set("prixMax", e.target.value)} />
          </Field>
          <Field label="Surface min (m²)">
            <input type="number" min="0" className={inputCls} placeholder="0" value={filters.surfMin} onChange={(e) => set("surfMin", e.target.value)} />
          </Field>
          <Field label="Surface max (m²)">
            <input type="number" min="0" className={inputCls} placeholder="—" value={filters.surfMax} onChange={(e) => set("surfMax", e.target.value)} />
          </Field>
          <Field label="Chambres">
            <select className={inputCls} value={filters.chambres} onChange={(e) => set("chambres", e.target.value)}>
              <option value="tous">Indifférent</option>
              <option value="1">1 et +</option>
              <option value="2">2 et +</option>
              <option value="3">3 et +</option>
              <option value="4">4 et +</option>
            </select>
          </Field>
          <Field label="Ameublement">
            <select className={inputCls} value={filters.meuble} onChange={(e) => set("meuble", e.target.value)}>
              <option value="tous">Indifférent</option>
              <option value="meuble">Meublé</option>
              <option value="non">Non meublé</option>
            </select>
          </Field>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 mb-4">
          <h2 style={SERIF} className="text-2xl font-bold text-emerald-950">
            {filtered.length} bien{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
          </h2>
          <select className={inputCls + " w-auto"} value={filters.sort} onChange={(e) => set("sort", e.target.value)}>
            <option value="recent">Plus récentes</option>
            <option value="prixAsc">Prix croissant</option>
            <option value="prixDesc">Prix décroissant</option>
            <option value="surface">Surface décroissante</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
            <p className="text-stone-600 font-medium">Aucun bien ne correspond à ces critères.</p>
            <button onClick={reset} className="mt-3 text-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950">
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((l) => (
              <ListingCard key={l.id} l={l} onOpen={onOpen} fav={favs.has(l.id)} toggleFav={toggleFav} />
            ))}
          </div>
        )}

        <div className="sm:hidden mt-8">
          <button onClick={() => go("post")}
            className="w-full inline-flex items-center justify-center gap-2 bg-amber-400 text-emerald-950 font-semibold text-sm px-4 py-3 rounded-xl">
            <Plus size={16} /> Déposer une annonce
          </button>
        </div>
      </section>
    </div>
  );
}

/* ------------------------- Fiche détaillée ------------------------- */

function OwnerPlaque({ l, onContact }) {
  return (
    <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-b from-amber-50 to-stone-50 p-5">
      <div className="flex items-center gap-3">
        <span className="w-12 h-12 rounded-full bg-emerald-950 text-amber-400 font-bold flex items-center justify-center text-sm">
          {initials(l.owner.nom)}
        </span>
        <div>
          <p style={SERIF} className="font-bold text-emerald-950">{l.owner.nom}</p>
          <p className="text-xs text-stone-500">Particulier · membre depuis {l.owner.depuis}</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white border border-amber-200 px-4 py-3">
        {l.phoneRevealed ? (
          <div className="flex items-center gap-2.5">
            <Unlock size={17} className="text-emerald-700" />
            <div>
              <p className="font-mono font-bold text-emerald-950 tracking-wide">{l.owner.phone}</p>
              <p className="text-[11px] text-emerald-700 font-semibold">Numéro révélé par le propriétaire</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <Lock size={17} className="text-stone-400" />
            <div>
              <p className="font-mono font-bold text-stone-500 tracking-wide">{maskPhone(l.owner.phone)}</p>
              <p className="text-[11px] text-stone-500">Masqué — {l.owner.nom.split(" ")[0]} peut le révéler à tout moment</p>
            </div>
          </div>
        )}
      </div>

      <button onClick={onContact}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-emerald-950 hover:bg-emerald-900 text-white font-semibold text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400">
        <MessageCircle size={16} /> Envoyer un message
      </button>
      <p className="mt-2.5 text-[11px] text-stone-500 flex items-start gap-1.5">
        <Clock size={12} className="mt-0.5 shrink-0" /> Répond généralement en quelques heures
      </p>
    </div>
  );
}

function DetailView({ l, back, onContact, fav, toggleFav, showToast }) {
  const [photo, setPhoto] = useState(0);
  const userPhotos = (l.photosData || []).map((src, i) => ({ src, label: `Photo ${i + 1}` }));
  if (l.terrasse && l.terrasse.photo) userPhotos.push({ src: l.terrasse.photo, label: "Terrasse" });
  if (l.parking && l.parking.photo) userPhotos.push({ src: l.parking.photo, label: "Parking" });
  const gallery = userPhotos.length > 0 ? userPhotos : [
    { variant: "ext", label: "Façade" },
    { variant: "salon", label: "Séjour" },
    { variant: "chambre", label: "Chambre" },
    { variant: "cuisine", label: "Cuisine" },
  ];
  const current = gallery[Math.min(photo, gallery.length - 1)];

  const suitesCount = l.chambresDetails ? l.chambresDetails.filter((r) => r.suite).length : (l.suites || 0);
  const specs = [
    [Ruler, "Surface totale", `${l.surface} m²`],
    [Info, "Type", l.chambres > 0 ? `S+${l.chambres}` : "Studio"],
    [BedDouble, "Chambres", l.chambres > 0 ? l.chambres : "—"],
    [Building2, "Étage", l.etage],
    [Sofa, "Ameublement", l.meuble ? "Meublé" : "Non meublé"],
  ];
  if (suitesCount > 0) specs.splice(3, 0, [KeyRound, "Suites parentales", suitesCount]);
  if (l.terrasse) specs.push([Home, "Terrasse", l.terrasse.surfTer ? `${l.terrasse.surfTer} m²` : "Oui"]);
  if (l.terrasse && l.terrasse.surfHab) specs.push([Ruler, "Dont habitable", `${l.terrasse.surfHab} m²`]);
  if (l.parking) specs.push([Check, "Parking", "Oui"]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-16">
      <button onClick={back} className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-950 mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-lg px-1">
        <ChevronLeft size={17} /> Retour aux annonces
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Galerie */}
          <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white">
            <div className="relative h-72 sm:h-96">
              {current.src
                ? <img src={current.src} alt={current.label} className="w-full h-full object-cover" />
                : <Illustration seed={l.id} variant={current.variant} className="w-full h-full" />}
              <span className="absolute bottom-3 left-3 bg-emerald-950/85 text-emerald-50 text-xs px-2.5 py-1 rounded-md">
                {current.label} · {Math.min(photo, gallery.length - 1) + 1}/{gallery.length}
              </span>
              <div className="absolute top-3 left-3"><TransacBadge transaction={l.transaction} /></div>
              <button onClick={() => toggleFav(l.id)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <Heart size={18} className={fav ? "text-amber-500 fill-amber-500" : "text-stone-500"} />
              </button>
            </div>
            <div className="flex gap-2 p-3 overflow-x-auto">
              {gallery.map((g, i) => (
                <button key={i} onClick={() => setPhoto(i)}
                  className={`relative w-24 h-16 shrink-0 rounded-lg overflow-hidden border-2 focus:outline-none ${i === photo ? "border-amber-400" : "border-transparent opacity-75 hover:opacity-100"}`}>
                  {g.src ? <img src={g.src} alt={g.label} className="w-full h-full object-cover" />
                    : <Illustration seed={l.id} variant={g.variant} className="w-full h-full" />}
                </button>
              ))}
              <button onClick={() => showToast("Lecture vidéo — disponible sur le site final 🎬")}
                className="relative w-24 h-16 shrink-0 rounded-lg overflow-hidden bg-emerald-950 flex flex-col items-center justify-center gap-0.5 text-emerald-50 focus:outline-none focus:ring-2 focus:ring-amber-400">
                <Play size={18} className="text-amber-400" />
                <span className="text-[10px] font-semibold">Vidéo visite</span>
              </button>
            </div>
          </div>

          {/* Titre + specs */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 style={SERIF} className="text-2xl font-bold text-emerald-950">{l.titre}</h1>
                <p className="text-sm text-stone-500 flex items-center gap-1 mt-1">
                  <MapPin size={14} /> {l.adresse}, {l.ville} · {l.quartier} · publié {l.posted}
                </p>
              </div>
              <p style={SERIF} className="text-2xl font-bold text-emerald-950 whitespace-nowrap">{priceLabel(l)}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
              {specs.map(([Icon, k, v]) => (
                <div key={k} className="rounded-xl bg-stone-50 border border-stone-200 px-3 py-2.5">
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1"><Icon size={12} /> {k}</p>
                  <p className="text-sm font-semibold text-emerald-950 mt-0.5">{v}</p>
                </div>
              ))}
            </div>

            <p className="text-sm text-stone-700 leading-relaxed mt-5">{l.description}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {l.amenities.map((a) => (
                <span key={a} className="text-xs font-medium bg-emerald-50 text-emerald-900 border border-emerald-100 px-2.5 py-1 rounded-full">{a}</span>
              ))}
            </div>
          </div>

          {/* Équipements */}
          {l.equipements && l.equipements.length > 0 && (
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <h2 style={SERIF} className="text-lg font-bold text-emerald-950 mb-3">Équipements & électroménager</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {l.equipements.map((e) => (
                  <div key={e.label} className="rounded-xl bg-stone-50 border border-stone-200 px-3.5 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-emerald-950">{e.label}</p>
                      <Etoiles value={e.etat} size={13} />
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {[e.type, e.marque].filter(Boolean).join(" · ") || "—"}
                      {e.etat > 0 ? ` · ${ETATS[e.etat - 1][1]}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Détail des chambres */}
          {l.chambresDetails && l.chambresDetails.length > 0 && (
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <h2 style={SERIF} className="text-lg font-bold text-emerald-950 mb-3">Détail des chambres</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {l.chambresDetails.map((r) => (
                  <div key={r.label} className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-emerald-950">{r.label}</p>
                      {r.suite && <span className="text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Suite parentale</span>}
                    </div>
                    <p className="text-xs text-stone-600 mt-1.5">
                      {r.lit} · {r.armoire === "Aucune" ? "Sans armoire" : `Armoire ${r.armoire.toLowerCase()}`} · {r.bureau ? `Bureau, ${r.chaises} chaise${Number(r.chaises) > 1 ? "s" : ""}` : "Sans bureau"}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <Etoiles value={r.etat} size={13} />
                      {r.etat > 0 && <span className="text-[11px] text-stone-500">{ETATS[r.etat - 1][1]}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Carte */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5">
            <h2 style={SERIF} className="text-lg font-bold text-emerald-950 mb-3">Localisation</h2>
            <FakeMap pin={l.pin} tall />
          </div>
        </div>

        {/* Colonne propriétaire */}
        <div className="space-y-4 lg:sticky lg:top-20 self-start">
          <OwnerPlaque l={l} onContact={onContact} />
          <div className="rounded-2xl border border-stone-200 bg-white p-4 text-xs text-stone-500 leading-relaxed">
            <p className="font-semibold text-stone-600 mb-1">Conseil DarNet</p>
            Ne versez jamais d'argent avant d'avoir visité le bien et vérifié l'identité du propriétaire.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- Chat ------------------------- */

function ChatView({ l, convo, back, onSend, onReveal }) {
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [convo.length]);

  const send = (text) => {
    const t = (text ?? draft).trim();
    if (!t) return;
    onSend(l.id, t);
    setDraft("");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-10">
      <button onClick={back} className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-950 mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-lg px-1">
        <ChevronLeft size={17} /> Retour à l'annonce
      </button>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col" style={{ minHeight: "70vh" }}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-200 bg-stone-50">
          <div className="w-12 h-9 rounded-lg overflow-hidden shrink-0">
            {l.photosData && l.photosData[0] ? <img src={l.photosData[0]} alt="" className="w-full h-full object-cover" />
              : <Illustration seed={l.id} variant="ext" className="w-full h-full" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-emerald-950 truncate">{l.owner.nom} · {l.titre}</p>
            <p className="text-xs text-stone-500">{l.ville} — {priceLabel(l)}</p>
          </div>
          {l.phoneRevealed ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded-lg font-mono">
              <Phone size={13} /> {l.owner.phone}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1.5 rounded-lg">
              <Lock size={13} /> Numéro masqué
            </span>
          )}
        </div>

        {!l.phoneRevealed && (
          <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-900">
            <Info size={14} className="shrink-0" />
            <span className="flex-1 min-w-40">Mode démo : sur le vrai site, seul le propriétaire voit ce bouton dans sa messagerie.</span>
            <button onClick={() => onReveal(l.id)}
              className="inline-flex items-center gap-1.5 bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 font-semibold px-3 py-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400">
              <Unlock size={13} /> Simuler : {l.owner.nom.split(" ")[0]} révèle son numéro
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-stone-50/60">
          {convo.length === 0 && (
            <div className="text-center py-8">
              <MessageCircle size={28} className="mx-auto text-stone-300" />
              <p className="text-sm text-stone-500 mt-2">Présentez-vous et posez vos questions à {l.owner.nom.split(" ")[0]}.</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)}
                    className="text-xs font-medium bg-white border border-stone-300 hover:border-emerald-600 text-stone-700 px-3 py-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-600">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {convo.map((m, i) =>
            m.from === "system" ? (
              <div key={i} className="flex justify-center">
                <span className="text-xs bg-amber-100 border border-amber-200 text-amber-900 font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                  <Unlock size={12} /> {m.text}
                </span>
              </div>
            ) : (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[78%] px-3.5 py-2.5 text-sm rounded-2xl ${m.from === "me"
                  ? "bg-emerald-950 text-emerald-50 rounded-br-md"
                  : "bg-white border border-stone-200 text-stone-800 rounded-bl-md"}`}>
                  <p>{m.text}</p>
                  <p className={`text-[10px] mt-1 ${m.from === "me" ? "text-emerald-300/70" : "text-stone-400"}`}>{m.t}</p>
                </div>
              </div>
            )
          )}
          <div ref={endRef} />
        </div>

        <div className="flex items-center gap-2 px-3 py-3 border-t border-stone-200 bg-white">
          <input className={inputCls} placeholder="Écrire un message…" value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") send(); }} />
          <button onClick={() => send()}
            className="shrink-0 w-11 h-11 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-400 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-amber-400"
            title="Envoyer">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- Boîte de réception ------------------------- */

function MessagesView({ listings, convos, openChat, go }) {
  const items = Object.keys(convos)
    .map((id) => ({ l: listings.find((x) => x.id === Number(id)), msgs: convos[id] }))
    .filter((x) => x.l && x.msgs.length > 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-16">
      <h1 style={SERIF} className="text-3xl font-bold text-emerald-950 mb-5">Messages</h1>
      {items.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
          <MessageCircle size={30} className="mx-auto text-stone-300" />
          <p className="text-stone-600 font-medium mt-3">Aucune conversation pour le moment.</p>
          <p className="text-sm text-stone-500 mt-1">Ouvrez une annonce et contactez son propriétaire pour démarrer.</p>
          <button onClick={() => go("home")}
            className="mt-4 inline-flex items-center gap-2 bg-emerald-950 text-white font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-amber-400">
            Explorer les annonces <ArrowRight size={15} />
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(({ l, msgs }) => {
            const last = msgs[msgs.length - 1];
            return (
              <button key={l.id} onClick={() => openChat(l.id)}
                className="w-full flex items-center gap-3 bg-white border border-stone-200 rounded-2xl p-3 hover:shadow-md transition-shadow text-left focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0">
                  {l.photosData && l.photosData[0] ? <img src={l.photosData[0]} alt="" className="w-full h-full object-cover" />
                    : <Illustration seed={l.id} variant="ext" className="w-full h-full" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-emerald-950 truncate">{l.owner.nom} · {l.titre}</p>
                  <p className="text-xs text-stone-500 truncate">
                    {last.from === "me" ? "Vous : " : ""}{last.text}
                  </p>
                </div>
                <span className="text-[11px] text-stone-400 shrink-0">{last.t}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------- Dépôt d'annonce (assistant en 5 étapes) ------------------------- */

const EMPTY_EQUIP = () => Object.fromEntries(EQUIP_CATALOG.map((e) => [e.id, { has: false, type: "", marque: "", etat: 0 }]));
const EMPTY_FORM = () => ({
  transaction: "location", type: "appartement", titre: "", description: "",
  surface: "", chambres: "2", suites: "0",
  terrasse: false, surfHab: "", surfTer: "", terrassePhoto: null,
  parking: false, parkingPhoto: null,
  etage: "", prix: "", meuble: false,
  equip: EMPTY_EQUIP(), rooms: [],
  ville: "", quartier: "", adresse: "", phone: "", photos: [], videoName: "",
});

const STEP_LABELS = ["Le bien", "Caractéristiques", "Équipements", "Chambres", "Publication"];

function PostView({ back, publish, showToast }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState(EMPTY_FORM);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setEquip = (id, patch) => setF((p) => ({ ...p, equip: { ...p.equip, [id]: { ...p.equip[id], ...patch } } }));
  const setRoom = (i, patch) => setF((p) => ({ ...p, rooms: p.rooms.map((r, j) => (j === i ? { ...r, ...patch } : r)) }));
  const setSuites = (v) => setF((p) => ({ ...p, suites: v, rooms: p.rooms.map((r, i) => ({ ...r, suite: i < Number(v) })) }));
  const photoInput = useRef(null);
  const videoInput = useRef(null);

  useEffect(() => {
    const n = f.type === "studio" ? 1 : Math.max(0, Math.min(8, Number(f.chambres) || 0));
    setF((p) => {
      if (p.rooms.length === n) return p;
      const rooms = Array.from({ length: n }, (_, i) =>
        p.rooms[i] || { lit: "Lit double", armoire: "Aucune", bureau: false, chaises: "1", suite: false, etat: 0 });
      return { ...p, rooms };
    });
  }, [f.chambres, f.type]);

  const addPhotos = (files) => {
    Array.from(files).slice(0, 8 - f.photos.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => setF((p) => ({ ...p, photos: [...p.photos, e.target.result] }));
      reader.readAsDataURL(file);
    });
  };

  const next = () => {
    if (step === 1 && !f.titre.trim()) { showToast("Ajoutez un titre à votre annonce"); return; }
    if (step === 2 && (!f.surface || !f.prix)) { showToast("Indiquez la superficie et le prix"); return; }
    setStep((s) => Math.min(5, s + 1));
  };

  const submit = () => {
    if (!f.ville.trim() || !f.phone.trim()) { showToast("Indiquez la ville et votre numéro de téléphone"); return; }
    const chambresN = f.type === "studio" ? 0 : Number(f.chambres) || 0;
    const suitesN = f.type === "studio" ? 0 : f.rooms.filter((r) => r.suite).length;
    const equipements = f.meuble
      ? EQUIP_CATALOG.filter((e) => f.equip[e.id].has).map((e) => ({
          label: e.label, type: f.equip[e.id].type || null, marque: f.equip[e.id].marque || null, etat: f.equip[e.id].etat || 0,
        }))
      : [];
    const chambresDetails = f.rooms.map((r, i) => ({
      label: f.type === "studio" ? "Pièce principale" : `Chambre ${i + 1}`, ...r,
    }));
    const amenities = [
      f.meuble ? "Meublé" : "Non meublé",
      f.terrasse && "Terrasse", f.parking && "Parking",
      suitesN > 0 && `${suitesN} suite${suitesN > 1 ? "s" : ""} parentale${suitesN > 1 ? "s" : ""}`,
    ].filter(Boolean);
    publish({
      transaction: f.transaction, type: f.type, titre: f.titre,
      description: f.description || "Description à venir — contactez le propriétaire pour en savoir plus.",
      prix: Number(f.prix), surface: Number(f.surface), chambres: chambresN, suites: suitesN, pieces: chambresN + 1,
      etage: f.etage || "—", meuble: f.meuble,
      ville: f.ville, quartier: f.quartier || "Centre", adresse: f.adresse || "Adresse communiquée après échange",
      phone: f.phone, photosData: f.photos, videoName: f.videoName,
      terrasse: f.terrasse ? { surfHab: Number(f.surfHab) || null, surfTer: Number(f.surfTer) || null, photo: f.terrassePhoto } : null,
      parking: f.parking ? { photo: f.parkingPhoto } : null,
      equipements, chambresDetails, amenities,
    });
  };

  const card = "bg-white rounded-2xl border border-stone-200 p-5";
  const chambresN = f.type === "studio" ? 0 : Number(f.chambres) || 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-16">
      <button onClick={back} className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-950 mb-4 focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-lg px-1">
        <ChevronLeft size={17} /> Retour
      </button>
      <h1 style={SERIF} className="text-3xl font-bold text-emerald-950">Déposer une annonce</h1>
      <p className="text-sm text-stone-500 mt-1 mb-5">Plus votre annonce est détaillée, plus vous attirez les bonnes personnes. Votre numéro restera masqué jusqu'à ce que vous décidiez de le révéler.</p>

      {/* Étapes */}
      <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
        {STEP_LABELS.map((s, i) => {
          const n = i + 1;
          return (
            <div key={s} className="flex items-center gap-1 shrink-0">
              {i > 0 && <span className={`w-5 h-0.5 rounded ${n <= step ? "bg-emerald-800" : "bg-stone-200"}`} />}
              <button onClick={() => n < step && setStep(n)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold focus:outline-none ${n === step ? "bg-emerald-950 text-white" : n < step ? "bg-emerald-50 text-emerald-900" : "bg-stone-100 text-stone-400"}`}>
                {n < step ? <Check size={12} /> : <span>{n}.</span>} {s}
              </button>
            </div>
          );
        })}
      </div>

      <div className="space-y-5">
        {step === 1 && (
          <>
            <div className={card}>
              <p className="text-sm font-bold text-emerald-950 mb-3">Vous souhaitez…</p>
              <div className="grid grid-cols-2 gap-3">
                {[["location", "Mettre en location", KeyRound], ["vente", "Vendre", Home]].map(([v, lab, Icon]) => (
                  <button key={v} onClick={() => set("transaction", v)}
                    className={`flex items-center gap-2.5 rounded-xl border-2 px-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 ${f.transaction === v ? "border-emerald-800 bg-emerald-50 text-emerald-950" : "border-stone-200 text-stone-600 hover:border-stone-300"}`}>
                    <Icon size={18} className={f.transaction === v ? "text-emerald-800" : "text-stone-400"} /> {lab}
                  </button>
                ))}
              </div>
              <p className="text-sm font-bold text-emerald-950 mt-5 mb-3">Type de bien</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TYPES.map(({ id, label, Icon }) => (
                  <button key={id} onClick={() => setF((p) => ({ ...p, type: id, suites: id === "studio" ? "0" : p.suites }))}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border-2 px-3 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 ${f.type === id ? "border-emerald-800 bg-emerald-50 text-emerald-950" : "border-stone-200 text-stone-600 hover:border-stone-300"}`}>
                    <Icon size={20} className={f.type === id ? "text-emerald-800" : "text-stone-400"} /> {label}
                  </button>
                ))}
              </div>
            </div>
            <div className={card + " space-y-4"}>
              <Field label="Titre de l'annonce *">
                <input className={inputCls} placeholder="Ex. S+2 lumineux avec terrasse, proche TGM"
                  value={f.titre} onChange={(e) => set("titre", e.target.value)} />
              </Field>
              <Field label="Description">
                <textarea className={inputCls} rows={4} placeholder="Décrivez le bien, le quartier, les points forts…"
                  value={f.description} onChange={(e) => set("description", e.target.value)} />
              </Field>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className={card}>
              <p className="text-sm font-bold text-emerald-950 mb-4">Superficie, chambres & prix</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Field label="Superficie totale (m²) *">
                  <input type="number" min="0" className={inputCls} placeholder="95" value={f.surface} onChange={(e) => set("surface", e.target.value)} />
                </Field>
                <Field label={f.transaction === "location" ? "Loyer DT /mois *" : "Prix DT *"}>
                  <input type="number" min="0" className={inputCls} placeholder={f.transaction === "location" ? "900" : "250 000"}
                    value={f.prix} onChange={(e) => set("prix", e.target.value)} />
                </Field>
                <Field label="Nombre de chambres">
                  <input type="number" min="0" max="8" className={inputCls} value={f.type === "studio" ? 0 : f.chambres}
                    disabled={f.type === "studio"}
                    onChange={(e) => setF((p) => ({ ...p, chambres: e.target.value, suites: String(Math.min(Number(p.suites) || 0, Number(e.target.value) || 0)) }))} />
                </Field>
                <Field label="Suites parentales">
                  <select className={inputCls} value={f.suites} disabled={f.type === "studio"} onChange={(e) => setSuites(e.target.value)}>
                    {Array.from({ length: chambresN + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </Field>
              </div>
              <p className="text-[11px] text-stone-400 mt-2">Une suite parentale est une chambre avec sa propre salle d'eau.</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Field label="Étage / niveaux">
                  <input className={inputCls} placeholder="4e avec ascenseur" value={f.etage} onChange={(e) => set("etage", e.target.value)} />
                </Field>
                <Field label="Ameublement">
                  <div className="flex rounded-xl bg-stone-100 p-1">
                    {[[false, "Non meublé"], [true, "Meublé"]].map(([v, lab]) => (
                      <button key={lab} onClick={() => set("meuble", v)}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold focus:outline-none ${f.meuble === v ? "bg-emerald-950 text-white shadow" : "text-stone-600"}`}>
                        {lab}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
            </div>

            <div className={card}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-sm font-bold text-emerald-950">Y a-t-il une terrasse ?</p>
                <OuiNon value={f.terrasse} onChange={(v) => set("terrasse", v)} />
              </div>
              {f.terrasse && (
                <div className="grid sm:grid-cols-3 gap-3 mt-4 items-end">
                  <Field label="Superficie habitable (m²)">
                    <input type="number" min="0" className={inputCls} placeholder="80" value={f.surfHab} onChange={(e) => set("surfHab", e.target.value)} />
                  </Field>
                  <Field label="Superficie terrasse (m²)">
                    <input type="number" min="0" className={inputCls} placeholder="15" value={f.surfTer} onChange={(e) => set("surfTer", e.target.value)} />
                  </Field>
                  <PhotoOne label="Photo de la terrasse" value={f.terrassePhoto} onChange={(v) => set("terrassePhoto", v)} />
                </div>
              )}
            </div>

            <div className={card}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-sm font-bold text-emerald-950">Y a-t-il une place de parking ?</p>
                <OuiNon value={f.parking} onChange={(v) => set("parking", v)} />
              </div>
              {f.parking && (
                <div className="mt-4">
                  <PhotoOne label="Photo du parking" value={f.parkingPhoto} onChange={(v) => set("parkingPhoto", v)} />
                </div>
              )}
            </div>
          </>
        )}

        {step === 3 && (
          f.meuble ? (
            <div className={card}>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-bold text-emerald-950">Équipements & électroménager</p>
                <AideEtat />
              </div>
              <p className="text-xs text-stone-500 mb-4">Pour chaque équipement présent, précisez le type, la marque et l'état (survolez le « ? » pour l'échelle des étoiles).</p>
              <div className="space-y-3">
                {EQUIP_CATALOG.map((eq) => {
                  const st = f.equip[eq.id];
                  return (
                    <div key={eq.id} className="rounded-xl border border-stone-200 p-3.5">
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <p className="text-sm font-semibold text-emerald-950">{eq.label}</p>
                        <OuiNon value={st.has} onChange={(v) => setEquip(eq.id, { has: v })} />
                      </div>
                      {st.has && (
                        <div className="grid sm:grid-cols-3 gap-3 mt-3">
                          {eq.types && (
                            <Field label="Type">
                              <select className={inputCls} value={st.type} onChange={(e) => setEquip(eq.id, { type: e.target.value })}>
                                <option value="">Choisir…</option>
                                {eq.types.map((t) => <option key={t}>{t}</option>)}
                              </select>
                            </Field>
                          )}
                          {eq.marque && (
                            <Field label="Marque">
                              <select className={inputCls} value={st.marque} onChange={(e) => setEquip(eq.id, { marque: e.target.value })}>
                                <option value="">Choisir…</option>
                                {MARQUES.map((m) => <option key={m}>{m}</option>)}
                              </select>
                            </Field>
                          )}
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5 flex items-center gap-1.5">État <AideEtat /></span>
                            <Etoiles value={st.etat} onChange={(v) => setEquip(eq.id, { etat: v })} size={20} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className={card + " text-center py-8"}>
              <Sofa size={30} className="mx-auto text-stone-300" />
              <p className="text-sm font-semibold text-emerald-950 mt-3">Bien non meublé</p>
              <p className="text-xs text-stone-500 mt-1">Il n'y a donc pas d'équipements à détailler. Revenez à l'étape précédente pour changer l'ameublement, ou continuez.</p>
            </div>
          )
        )}

        {step === 4 && (
          f.rooms.length === 0 ? (
            <div className={card + " text-center py-8"}>
              <BedDouble size={30} className="mx-auto text-stone-300" />
              <p className="text-sm font-semibold text-emerald-950 mt-3">Aucune chambre indiquée</p>
              <p className="text-xs text-stone-500 mt-1">Indiquez le nombre de chambres à l'étape « Caractéristiques », ou continuez si le bien n'en possède pas.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {f.rooms.map((r, i) => (
                <div key={i} className={card}>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <p className="text-sm font-bold text-emerald-950">{f.type === "studio" ? "Pièce principale" : `Chambre ${i + 1}`}</p>
                    {f.type !== "studio" && (
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-600 cursor-pointer">
                        <input type="checkbox" checked={r.suite} onChange={(e) => setRoom(i, { suite: e.target.checked })}
                          className="w-4 h-4 accent-emerald-800" />
                        Suite parentale (salle d'eau privative)
                      </label>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <Field label="Lit">
                      <select className={inputCls} value={r.lit} onChange={(e) => setRoom(i, { lit: e.target.value })}>
                        {["Lit double", "Lit simple", "Deux lits simples", "Sans lit"].map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Armoire">
                      <select className={inputCls} value={r.armoire} onChange={(e) => setRoom(i, { armoire: e.target.value })}>
                        {["Aucune", "Encastrée", "Indépendante"].map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field label="Bureau">
                      <OuiNon value={r.bureau} onChange={(v) => setRoom(i, { bureau: v })} />
                    </Field>
                    {r.bureau && (
                      <Field label="Nombre de chaises">
                        <input type="number" min="0" max="9" className={inputCls} value={r.chaises} onChange={(e) => setRoom(i, { chaises: e.target.value })} />
                      </Field>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">État de la chambre</span>
                    <Etoiles value={r.etat} onChange={(v) => setRoom(i, { etat: v })} size={20} />
                    <AideEtat />
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {step === 5 && (
          <>
            <div className={card + " space-y-4"}>
              <p className="text-sm font-bold text-emerald-950">Localisation</p>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Ville *">
                  <input className={inputCls} placeholder="Tunis" value={f.ville} onChange={(e) => set("ville", e.target.value)} />
                </Field>
                <Field label="Quartier">
                  <input className={inputCls} placeholder="Ennasr" value={f.quartier} onChange={(e) => set("quartier", e.target.value)} />
                </Field>
              </div>
              <Field label="Adresse">
                <input className={inputCls} placeholder="12, avenue Habib Bourguiba" value={f.adresse} onChange={(e) => set("adresse", e.target.value)} />
              </Field>
              <FakeMap pin={{ x: 50, y: 45 }} />
              <p className="text-xs text-stone-500 -mt-1">Sur le site final : géocodage automatique de l'adresse et épingle ajustable sur Google Maps.</p>
            </div>

            <div className={card}>
              <p className="text-sm font-bold text-emerald-950 mb-3">Photos & vidéo</p>
              <input ref={photoInput} type="file" accept="image/*" multiple className="hidden"
                onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
              <input ref={videoInput} type="file" accept="video/*" className="hidden"
                onChange={(e) => { if (e.target.files[0]) set("videoName", e.target.files[0].name); e.target.value = ""; }} />
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {f.photos.map((src, i) => (
                  <div key={i} className="relative h-20 rounded-xl overflow-hidden border border-stone-200">
                    <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    <button onClick={() => set("photos", f.photos.filter((_, j) => j !== i))}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center text-stone-600 hover:text-red-600 focus:outline-none">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                {f.photos.length < 8 && (
                  <button onClick={() => photoInput.current?.click()}
                    className="h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-600 text-stone-500 hover:text-emerald-800 flex flex-col items-center justify-center gap-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600">
                    <Camera size={17} /> Ajouter
                  </button>
                )}
              </div>
              <button onClick={() => videoInput.current?.click()}
                className="mt-3 w-full rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-600 text-stone-500 hover:text-emerald-800 flex items-center justify-center gap-2 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <Video size={16} /> {f.videoName ? `Vidéo ajoutée : ${f.videoName}` : "Ajouter une vidéo de visite (facultatif)"}
              </button>
              <p className="text-xs text-stone-400 mt-2">Démo : les photos s'affichent réellement dans l'annonce ; la vidéo est simulée.</p>
            </div>

            <div className={card + " space-y-3"}>
              <p className="text-sm font-bold text-emerald-950">Contact</p>
              <Field label="Votre numéro de téléphone *">
                <input className={inputCls} placeholder="22 345 678" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
              <p className="text-xs text-stone-500 flex items-start gap-1.5 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5">
                <Lock size={13} className="mt-0.5 shrink-0 text-amber-600" />
                Ce numéro sera masqué sur l'annonce. Vous pourrez le révéler à tout moment, contact par contact, depuis votre messagerie.
              </p>
            </div>
          </>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}
            className={`inline-flex items-center gap-1.5 font-semibold text-sm px-4 py-3 rounded-xl focus:outline-none ${step === 1 ? "text-stone-300 cursor-not-allowed" : "text-emerald-900 hover:bg-stone-200"}`}>
            <ChevronLeft size={16} /> Précédent
          </button>
          {step < 5 ? (
            <button onClick={next}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-sm px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600">
              Suivant <ChevronRight size={16} />
            </button>
          ) : (
            <button onClick={submit}
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-sm px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600">
              <Check size={17} /> Publier l'annonce
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------- Inscription sécurisée / connexion ------------------------- */

function AuthModal({ open, close, onLogin, account, setAccount }) {
  const [mode, setMode] = useState("signup");
  const [step, setStep] = useState(1);
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [pwd, setPwd] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPwd, setLoginPwd] = useState("");
  const [err, setErr] = useState("");
  const refs = useRef([]);
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  useEffect(() => {
    if (open) {
      setMode(account ? "login" : "signup");
      setStep(1); setErr("");
      setCode(["", "", "", "", "", ""]); setPwd(""); setPwd2(""); setLoginPwd("");
      setLoginEmail(account ? account.email : "");
    }
  }, [open]);

  if (!open) return null;

  const genCode = () => { const c = String(Math.floor(100000 + Math.random() * 900000)); setSentCode(c); return c; };

  const step1Next = () => {
    setErr("");
    if (!prenom.trim() || !nom.trim()) { setErr("Indiquez votre prénom et votre nom."); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setErr("Adresse e-mail invalide."); return; }
    genCode(); setStep(2);
  };
  const verify = () => {
    setErr("");
    if (code.join("") === sentCode) { setStep(3); }
    else { setErr("Code incorrect — vérifiez l'e-mail de démonstration ci-dessous."); }
  };
  const setPassword = () => {
    setErr("");
    if (pwd.length < 8) { setErr("Le mot de passe doit contenir au moins 8 caractères."); return; }
    if (pwd !== pwd2) { setErr("Les deux mots de passe ne correspondent pas."); return; }
    setAccount({ prenom: cap(prenom.trim()), nom: cap(nom.trim()), email: email.trim().toLowerCase(), password: pwd });
    setStep(4);
  };
  const doLogin = () => {
    setErr("");
    if (!account) { setErr("Aucun compte n'existe pour l'instant (démo : les comptes ne sont pas conservés après actualisation de la page). Créez d'abord un compte."); return; }
    if (loginEmail.trim().toLowerCase() !== account.email) { setErr("Aucun compte trouvé avec cet e-mail."); return; }
    if (loginPwd !== account.password) { setErr("Mot de passe incorrect."); return; }
    onLogin({ name: `${account.prenom} ${account.nom}` });
  };

  const titles = { 1: "Créer un compte", 2: "Vérifiez votre e-mail", 3: "Choisissez un mot de passe", 4: "Compte créé !" };
  const btnCls = "w-full inline-flex items-center justify-center gap-1.5 bg-emerald-950 hover:bg-emerald-900 text-white font-semibold text-sm py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400";
  const linkCls = "w-full text-center text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4 focus:outline-none";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/50 backdrop-blur-sm" onClick={close}>
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-1">
          <h2 style={SERIF} className="text-xl font-bold text-emerald-950">{mode === "login" ? "Se connecter" : titles[step]}</h2>
          <button onClick={close} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 focus:outline-none"><X size={18} /></button>
        </div>
        {mode === "signup" && step < 4 ? (
          <p className="text-xs text-stone-400 mb-4 flex items-center gap-1">
            Étape {step} sur 3 · inscription sécurisée <ShieldCheck size={12} className="text-emerald-700" />
          </p>
        ) : (
          <div className="mb-4" />
        )}

        {err && <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-3">{err}</p>}

        {mode === "login" ? (
          <div className="space-y-3">
            {account && (
              <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 flex items-center gap-1.5">
                <CheckCircle2 size={13} className="shrink-0" /> Compte vérifié — saisissez le mot de passe que vous avez créé.
              </p>
            )}
            <Field label="Adresse e-mail">
              <input type="email" className={inputCls} placeholder="vous@exemple.tn" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
            </Field>
            <Field label="Mot de passe">
              <input type="password" className={inputCls} placeholder="••••••••" value={loginPwd}
                onChange={(e) => setLoginPwd(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }} />
            </Field>
            <button onClick={doLogin} className={btnCls}>Se connecter</button>
            <button onClick={() => { setMode("signup"); setStep(1); setErr(""); }} className={linkCls}>
              Pas encore de compte — créer un compte sécurisé
            </button>
          </div>
        ) : step === 1 ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Prénom *">
                <input className={inputCls} placeholder="Sami" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
              </Field>
              <Field label="Nom *">
                <input className={inputCls} placeholder="Khelifi" value={nom} onChange={(e) => setNom(e.target.value)} />
              </Field>
            </div>
            <Field label="Adresse e-mail *">
              <input type="email" className={inputCls} placeholder="vous@exemple.tn" value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") step1Next(); }} />
            </Field>
            <p className="text-[11px] text-stone-400">Un code de vérification à 6 chiffres sera envoyé à cette adresse.</p>
            <button onClick={step1Next} className={btnCls}>Suivant <ChevronRight size={15} /></button>
            <button onClick={() => { setMode("login"); setErr(""); }} className={linkCls}>
              J'ai déjà un compte — me connecter
            </button>
          </div>
        ) : step === 2 ? (
          <div className="space-y-3">
            <p className="text-sm text-stone-600">Un code à 6 chiffres a été envoyé à <b className="text-emerald-950">{email.trim()}</b>. Saisissez-le pour vérifier votre adresse.</p>
            <div className="flex justify-center gap-1.5"
              onPaste={(e) => {
                const t = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
                if (t) {
                  e.preventDefault();
                  const a = t.split("");
                  while (a.length < 6) a.push("");
                  setCode(a);
                  refs.current[Math.min(t.length, 5)]?.focus();
                }
              }}>
              {code.map((d, i) => (
                <input key={i} ref={(el) => (refs.current[i] = el)} value={d} inputMode="numeric" maxLength={1}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "").slice(-1);
                    setCode((p) => p.map((x, j) => (j === i ? v : x)));
                    if (v && i < 5) refs.current[i + 1]?.focus();
                  }}
                  onKeyDown={(e) => { if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus(); }}
                  className="w-10 h-12 text-center text-lg font-bold rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600" />
              ))}
            </div>
            <button onClick={verify} className={btnCls}>Vérifier le code</button>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5"><Mail size={12} /> Démo — e-mail simulé</p>
              <p className="text-xs text-stone-500 mt-1.5">De : DarNet · À : {email.trim() || "vous"}</p>
              <p className="text-sm text-stone-800 mt-1.5">Votre code de vérification DarNet :</p>
              <p style={SERIF} className="text-2xl font-bold tracking-widest text-emerald-950">{sentCode}</p>
              <p className="text-[11px] text-stone-500 mt-1.5">Sur le site final, ce code arriverait dans votre vraie boîte mail.</p>
            </div>
            <button onClick={() => { genCode(); setCode(["", "", "", "", "", ""]); setErr(""); }}
              className="w-full text-xs font-semibold text-emerald-800 hover:text-emerald-950 inline-flex items-center justify-center gap-1.5 focus:outline-none">
              <RefreshCw size={12} /> Renvoyer un nouveau code
            </button>
          </div>
        ) : step === 3 ? (
          <div className="space-y-3">
            <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 flex items-center gap-1.5">
              <CheckCircle2 size={13} className="shrink-0" /> E-mail vérifié : {email.trim()}
            </p>
            <Field label="Mot de passe (8 caractères min.) *">
              <input type="password" className={inputCls} placeholder="••••••••" value={pwd} onChange={(e) => setPwd(e.target.value)} />
            </Field>
            <Field label="Confirmez le mot de passe *">
              <input type="password" className={inputCls} placeholder="••••••••" value={pwd2}
                onChange={(e) => setPwd2(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") setPassword(); }} />
            </Field>
            <button onClick={setPassword} className={btnCls}>Créer mon compte</button>
          </div>
        ) : (
          <div className="text-center py-2">
            <ShieldCheck size={44} className="mx-auto text-emerald-700" />
            <h3 style={SERIF} className="text-lg font-bold text-emerald-950 mt-3">Tout est bon, {cap(prenom.trim())} !</h3>
            <p className="text-sm text-stone-600 mt-1">Votre compte <b>{email.trim().toLowerCase()}</b> est vérifié et sécurisé.</p>
            <button onClick={() => { setMode("login"); setLoginEmail(email.trim().toLowerCase()); setLoginPwd(""); setErr(""); }}
              className={btnCls + " mt-4"}>
              Ouvrir la page de connexion <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------- Widgets flottants (avis + assistant) ------------------------- */

function FloatingWidgets({ hiddenAll }) {
  const [assistOpen, setAssistOpen] = useState(false);
  const [fbOpen, setFbOpen] = useState(false);
  const shown = useRef(false);
  useEffect(() => {
    const t = setTimeout(() => {
      if (!shown.current) { shown.current = true; setFbOpen(true); }
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  const [msgs, setMsgs] = useState([{ from: "bot", text: BOT_INTRO }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  useEffect(() => {
    if (assistOpen) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length, typing, assistOpen]);

  const send = (txt) => {
    const t = (txt ?? draft).trim();
    if (!t || typing) return;
    setMsgs((p) => [...p, { from: "me", text: t }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((p) => [...p, { from: "bot", text: botReply(t) }]);
    }, 900);
  };

  const [note, setNote] = useState(0);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);
  const sendFeedback = () => {
    if (!note) return;
    setSent(true);
    setTimeout(() => setFbOpen(false), 2200);
  };

  const panelStyle = { maxWidth: "calc(100vw - 2rem)" };

  return (
    <div className={`fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 ${hiddenAll ? "hidden" : ""}`}>
      {/* Panneau avis */}
      <div className={`${fbOpen ? "" : "hidden"} w-80 bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden`} style={panelStyle}>
        <div className="flex items-center justify-between px-4 py-3 bg-amber-400">
          <p className="text-sm font-bold text-emerald-950 flex items-center gap-1.5"><Star size={15} /> Votre avis compte</p>
          <button onClick={() => setFbOpen(false)} className="text-emerald-950/70 hover:text-emerald-950 focus:outline-none"><X size={16} /></button>
        </div>
        {sent ? (
          <div className="p-5 text-center">
            <CheckCircle2 size={34} className="mx-auto text-emerald-700" />
            <p className="text-sm font-semibold text-emerald-950 mt-2">Merci beaucoup ! 💚</p>
            <p className="text-xs text-stone-500 mt-1">Votre avis a bien été enregistré, il nous aidera à améliorer DarNet.</p>
          </div>
        ) : (
          <div className="p-4">
            <p className="text-sm text-stone-700">Merci pour votre visite ! 🙏 Donnez-nous votre avis sur le site pour que nous puissions améliorer notre service.</p>
            <div className="flex justify-center mt-3"><Etoiles value={note} onChange={setNote} size={26} /></div>
            <textarea className={inputCls + " mt-3"} rows={2} placeholder="Un commentaire ? (facultatif)"
              value={comment} onChange={(e) => setComment(e.target.value)} />
            <button onClick={sendFeedback}
              className={`mt-3 w-full font-semibold text-sm py-2.5 rounded-xl focus:outline-none ${note ? "bg-emerald-950 text-white hover:bg-emerald-900" : "bg-stone-200 text-stone-400 cursor-not-allowed"}`}>
              Envoyer mon avis
            </button>
          </div>
        )}
      </div>

      {/* Panneau assistant */}
      <div className={`${assistOpen ? "" : "hidden"} w-80 bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden flex flex-col`}
        style={{ ...panelStyle, height: "26rem" }}>
        <div className="flex items-center justify-between px-4 py-3 bg-emerald-950">
          <p className="text-sm font-bold text-emerald-50 flex items-center gap-1.5">
            <Bot size={15} className="text-amber-400" /> Assistant DarNet <span className="text-[10px] font-normal text-emerald-200/70">· démo</span>
          </p>
          <button onClick={() => setAssistOpen(false)} className="text-emerald-200 hover:text-white focus:outline-none"><X size={16} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-stone-50/70">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] px-3 py-2 text-[13px] leading-snug rounded-2xl ${m.from === "me" ? "bg-emerald-950 text-emerald-50 rounded-br-md" : "bg-white border border-stone-200 text-stone-800 rounded-bl-md"}`}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="px-3 py-2 text-[13px] rounded-2xl bg-white border border-stone-200 text-stone-400 animate-pulse">Assistant écrit…</div>
            </div>
          )}
          {msgs.length === 1 && !typing && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Comment déposer une annonce ?", "Comment contacter un propriétaire ?", "C'est quoi un S+2 ?"].map((s) => (
                <button key={s} onClick={() => send(s)}
                  className="text-[11px] font-medium bg-white border border-stone-300 hover:border-emerald-600 text-stone-700 px-2.5 py-1 rounded-full focus:outline-none">
                  {s}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-2.5 border-t border-stone-200 bg-white">
          <input className={inputCls} placeholder="Posez votre question…" value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") send(); }} />
          <button onClick={() => send()}
            className="shrink-0 w-10 h-10 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-400 flex items-center justify-center focus:outline-none"
            title="Envoyer">
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Boutons flottants */}
      <div className="flex gap-2.5">
        <button onClick={() => { setFbOpen((o) => !o); setAssistOpen(false); }} title="Donner mon avis"
          className="w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 text-emerald-950 shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-emerald-600">
          <Star size={20} />
        </button>
        <button onClick={() => { setAssistOpen((o) => !o); setFbOpen(false); }} title="Assistant DarNet"
          className="w-12 h-12 rounded-full bg-emerald-950 hover:bg-emerald-900 text-amber-400 shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-amber-400">
          <Bot size={20} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------- Application ------------------------- */

export default function App() {
  const [view, setView] = useState("home");
  const [selectedId, setSelectedId] = useState(null);
  const [listings, setListings] = useState(SEED_LISTINGS);
  const [convos, setConvos] = useState({});
  const [favs, setFavs] = useState(new Set());
  const [user, setUser] = useState(null);
  const [account, setAccount] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [pending, setPending] = useState(null);
  const [toast, setToast] = useState("");
  const [filters, setFilters] = useState({
    mode: "location", type: "tous", ville: "", prixMin: "", prixMax: "",
    surfMin: "", surfMax: "", chambres: "tous", meuble: "tous", sort: "recent",
  });

  const showToast = (t) => setToast(t);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => { window.scrollTo(0, 0); }, [view, selectedId]);

  const selected = listings.find((l) => l.id === selectedId);

  const requireAuth = (action) => {
    if (user) { action(); return; }
    setPending(() => action);
    setAuthOpen(true);
  };

  const go = (v) => {
    if (v === "post") { requireAuth(() => setView("post")); return; }
    if (v === "messages") { requireAuth(() => setView("messages")); return; }
    setView(v);
  };

  const openListing = (id) => { setSelectedId(id); setView("detail"); };
  const openChat = (id) => requireAuth(() => { setSelectedId(id); setView("chat"); });

  const toggleFav = (id) =>
    requireAuth(() =>
      setFavs((p) => {
        const n = new Set(p);
        if (n.has(id)) { n.delete(id); } else { n.add(id); showToast("Ajouté aux favoris ❤️"); }
        return n;
      })
    );

  const sendMessage = (id, text) => {
    setConvos((p) => ({ ...p, [id]: [...(p[id] || []), { from: "me", text, t: now() }] }));
    const count = (convos[id] || []).filter((m) => m.from === "me").length;
    setTimeout(() => {
      setConvos((p) => ({ ...p, [id]: [...(p[id] || []), { from: "owner", text: REPLIES[count % REPLIES.length], t: now() }] }));
    }, 1300);
  };

  const revealPhone = (id) => {
    setListings((p) => p.map((l) => (l.id === id ? { ...l, phoneRevealed: true } : l)));
    const l = listings.find((x) => x.id === id);
    setConvos((p) => ({
      ...p,
      [id]: [...(p[id] || []), { from: "system", text: `${l.owner.nom.split(" ")[0]} a partagé son numéro : ${l.owner.phone}`, t: now() }],
    }));
    showToast("Numéro révélé dans la conversation 📞");
  };

  const publish = (d) => {
    const nl = {
      id: Date.now(), ...d, posted: "à l'instant",
      owner: { nom: user?.name || "Vous", phone: d.phone, depuis: "aujourd'hui" },
      phoneRevealed: false, isNew: true,
      pin: { x: 20 + Math.round(Math.random() * 60), y: 25 + Math.round(Math.random() * 45) },
    };
    setListings((p) => [nl, ...p]);
    setFilters((f) => ({ ...f, mode: "tous", type: "tous", ville: "", prixMin: "", prixMax: "", surfMin: "", surfMax: "", chambres: "tous", meuble: "tous" }));
    setView("home");
    showToast("Annonce publiée — la voilà en tête de liste ✨");
  };

  const login = (u) => {
    setUser(u);
    setAuthOpen(false);
    showToast(`Bienvenue, ${u.name.split(" ")[0]} !`);
    if (pending) { const a = pending; setPending(null); setTimeout(a, 50); }
  };

  const msgCount = Object.values(convos).filter((c) => c.length > 0).length;

  return (
    <div className="min-h-screen bg-stone-100" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}>
      <Header user={user} msgCount={msgCount} go={go}
        onAuth={() => setAuthOpen(true)}
        onLogout={() => { setUser(null); showToast("À bientôt sur DarNet 👋"); }} />

      {view === "home" && (
        <HomeView listings={listings} filters={filters} setFilters={setFilters}
          onOpen={openListing} favs={favs} toggleFav={toggleFav} go={go} />
      )}
      {view === "detail" && selected && (
        <DetailView l={selected} back={() => setView("home")}
          onContact={() => openChat(selected.id)}
          fav={favs.has(selected.id)} toggleFav={toggleFav} showToast={showToast} />
      )}
      {view === "chat" && selected && (
        <ChatView l={selected} convo={convos[selected.id] || []}
          back={() => setView("detail")} onSend={sendMessage} onReveal={revealPhone} />
      )}
      {view === "messages" && (
        <MessagesView listings={listings} convos={convos} openChat={openChat} go={go} />
      )}
      {view === "post" && (
        <PostView back={() => setView("home")} publish={publish} showToast={showToast} />
      )}

      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-3">
          <span style={SERIF} className="font-bold text-emerald-950">Dar<span className="text-amber-500 italic">Net</span></span>
          <p className="text-xs text-stone-400">Prototype de démonstration · annonces entre particuliers en Tunisie 🇹🇳 · location & vente</p>
        </div>
      </footer>

      <FloatingWidgets hiddenAll={view === "chat"} />

      <AuthModal open={authOpen}
        close={() => { setAuthOpen(false); setPending(null); }}
        onLogin={login} account={account} setAccount={setAccount} />
      <Toast toast={toast} />
    </div>
  );
}
