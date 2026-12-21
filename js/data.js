/* ===== Catalogue =====
   Modifiez ici vos produits. Pour ajouter une photo : "images": ["images/nom.jpg", "images/nom-2.jpg"]
   (sans photo, un visuel dégradé élégant est affiché à la place).
   price = prix actuel, compareAt = ancien prix (affiche le badge "En solde"). */
const CATEGORIES = {
  perruques: { name: "Perruques", desc: "Perruques en cheveux 100 % naturels, lace HD invisible, prêtes à porter." },
  bundles: { name: "Bundles", desc: "Mèches vierges et raw hair, sélectionnées à la main pour leur longévité." },
  closures: { name: "Closures & Frontals", desc: "Finitions lace HD pour un rendu naturel du cuir chevelu." },
  accessoires: { name: "Accessoires", desc: "Colles, sprays et soins pour poser et entretenir votre perruque." },
};

const SUBCATS = { virgin: "Virgin Hair", raw: "Raw Hair" };

const LENGTHS = ["14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\""];

const PRODUCTS = [
  { id: "alba", name: "Alba", cat: "perruques", sub: "virgin", texture: "Body Wave", images: ["images/photo-custom-1.jpg","images/photo-custom-2.jpg"], price: 289, compareAt: 349, isNew: true, rating: 4.9, reviews: 64,
    colors: ["#2b211b", "#0e0b0a"], options: { Longueur: LENGTHS.slice(0, 5), Densité: ["180 %", "200 %", "250 %"], Lace: ["5x5 HD", "13x4 HD"] }, extras: [0, 30, 60, 90, 120] },
  { id: "celeste", name: "Céleste", cat: "perruques", sub: "raw", texture: "Body Wave · Wispy", images: ["images/photo-meches.jpg","images/photo-paiement.jpg"], price: 459, isNew: true, rating: 5, reviews: 38,
    colors: ["#5b3a26", "#1c130e"], options: { Longueur: LENGTHS.slice(1), Densité: ["200 %", "250 %"], Lace: ["13x4 HD", "13x6 HD"] }, extras: [0, 40, 80, 120, 160, 200] },
  { id: "noor", name: "Noor", cat: "perruques", sub: "virgin", texture: "Bob lisse", price: 185, compareAt: 220, rating: 4.8, reviews: 112,
    colors: ["#1a1411", "#3d2c22"], options: { Longueur: ["10\"", "12\"", "14\""], Densité: ["180 %", "200 %"], Lace: ["5x5 HD", "13x4 HD"] }, extras: [0, 20, 40] },
  { id: "ambre", name: "Ambre", cat: "perruques", sub: "virgin", texture: "Deep Wave · Miel", price: 349, isNew: true, rating: 4.9, reviews: 27,
    colors: ["#a26b3c", "#4a2e1a"], options: { Longueur: LENGTHS.slice(2), Densité: ["200 %", "250 %"], Lace: ["13x4 HD"] }, extras: [0, 30, 60, 90, 120] },
  { id: "rubis", name: "Rubis", cat: "perruques", sub: "raw", texture: "Lisse · Bordeaux", price: 520, rating: 5, reviews: 19,
    colors: ["#6b1d24", "#2a0b0e"], options: { Longueur: LENGTHS.slice(2), Densité: ["200 %", "250 %"], Lace: ["13x6 HD"] }, extras: [0, 40, 80, 120, 160] },
  { id: "sahel", name: "Sahel", cat: "perruques", sub: "raw", texture: "Layered · Frange rideau", images: ["images/photo-meches-2.jpg","images/photo-confection.jpg"], price: 398, compareAt: 455, rating: 4.7, reviews: 51,
    colors: ["#3a281d", "#120d0a"], options: { Longueur: LENGTHS.slice(0, 5), Densité: ["200 %", "250 %"], Lace: ["5x5 HD", "13x4 HD"] }, extras: [0, 30, 60, 90, 120] },
  { id: "ivoire", name: "Ivoire", cat: "perruques", sub: "virgin", texture: "Blond 613", price: 412, rating: 4.8, reviews: 22,
    colors: ["#dcc39a", "#9a7a4e"], options: { Longueur: LENGTHS.slice(1, 6), Densité: ["180 %", "200 %"], Lace: ["13x4 HD"] }, extras: [0, 35, 70, 105, 140] },
  { id: "onyx", name: "Onyx", cat: "perruques", sub: "raw", texture: "Layered Wave", images: ["images/photo-conseils.jpg","images/photo-hero.jpg"], price: 545, rating: 4.9, reviews: 9, soldOut: true,
    colors: ["#0f0c0b", "#2c2420"], options: { Longueur: LENGTHS.slice(3), Densité: ["250 %"], Lace: ["13x6 HD"] }, extras: [0, 50, 100, 150] },

  { id: "bundle-virgin-lisse", name: "Virgin Lisse", cat: "bundles", sub: "virgin", texture: "Lot de 3 mèches", price: 165, rating: 4.8, reviews: 88,
    colors: ["#2a201a", "#0e0b0a"], options: { Longueur: LENGTHS }, extras: [0, 15, 30, 45, 60, 75, 90] },
  { id: "bundle-raw-wavy", name: "Raw Wavy", cat: "bundles", sub: "raw", texture: "Lot de 3 mèches", price: 239, compareAt: 279, rating: 4.9, reviews: 41,
    colors: ["#4b3424", "#16100c"], options: { Longueur: LENGTHS }, extras: [0, 20, 40, 60, 80, 100, 120] },
  { id: "bundle-raw-curly", name: "Raw Curly", cat: "bundles", sub: "raw", texture: "Lot de 3 mèches", price: 259, isNew: true, rating: 5, reviews: 12,
    colors: ["#3b2a1f", "#0f0b09"], options: { Longueur: LENGTHS }, extras: [0, 20, 40, 60, 80, 100, 120] },

  { id: "closure-5x5", name: "Closure 5x5 HD", cat: "closures", texture: "Lace HD invisible", price: 89, rating: 4.7, reviews: 56,
    colors: ["#e4d3bd", "#b89a7a"], options: { Longueur: ["14\"", "16\"", "18\""], Texture: ["Lisse", "Body Wave"] }, extras: [0, 10, 20] },
  { id: "frontal-13x4", name: "Frontal 13x4 HD", cat: "closures", texture: "Lace HD invisible", price: 129, compareAt: 149, rating: 4.8, reviews: 33,
    colors: ["#d9c4a8", "#a58463"], options: { Longueur: ["14\"", "16\"", "18\"", "20\""], Texture: ["Lisse", "Body Wave", "Deep Wave"] }, extras: [0, 10, 20, 30] },

  { id: "glue-invisible", name: "Colle Invisible", cat: "accessoires", texture: "Tenue 6 semaines", price: 24.9, rating: 4.8, reviews: 210, bestSeller: true,
    colors: ["#efe7dc", "#cbbba5"] },
  { id: "spray-fixant", name: "Spray Fixant Lace", cat: "accessoires", texture: "Fixation sans résidu", price: 15.9, rating: 4.6, reviews: 98,
    colors: ["#e9e1d6", "#bfae96"] },
  { id: "kit-pose", name: "Kit Pose Essentiel", cat: "accessoires", texture: "Colle + spray + bande + peigne", price: 45.9, compareAt: 54.9, rating: 4.9, reviews: 74,
    colors: ["#1c1c1c", "#4a3f35"] },
  { id: "serum-soie", name: "Sérum Soie", cat: "accessoires", texture: "Brillance & anti-frisottis", price: 22, rating: 4.7, reviews: 45,
    colors: ["#d6b98c", "#8c6a3f"] },
];

const FREE_SHIPPING = 150; // € — seuil de livraison offerte

/* ===== Paiement (gratuit, sans abonnement) =====
   PAYPAL_ME : votre nom PayPal.me (lien paypal.me/VOTRE-NOM, à créer gratuitement sur paypal.me).
   WHATSAPP : votre numéro au format international, sans + ni espaces (ex. 33612345678). */
const PAYPAL_ME = "VOTRE-NOM-PAYPAL";
const WHATSAPP = "33600000000";
const SHIPPING_COST = 9.9;

/* ===== Réservations (Cal.com, gratuit) =====
   1. Créez un compte sur cal.com  2. Créez un "Event type" par prestation
   3. CAL_USERNAME = votre identifiant (cal.com/IDENTIFIANT), slug = fin du lien de la prestation
      ex. lien cal.com/newhair/pose-perruque → CAL_USERNAME "newhair", slug "pose-perruque".
   Laissez CAL_USERNAME vide tant que le compte n'existe pas : la page proposera WhatsApp. */
const CAL_USERNAME = "";
const SERVICES = [
  { slug: "pose-perruque", name: "Pose de perruque", duration: "1h30", price: 60, desc: "Pose lace HD, collage ou glueless, coiffage inclus." },
  { slug: "customisation", name: "Customisation perruque", duration: "1h", price: 25, desc: "Décoloration des nœuds + customisation de la tulle, avec ou sans naija hairline." },
  { slug: "coloration", name: "Coloration perruque", duration: "3h", price: 90, desc: "Coloration sur mesure, balayage, ombré." },
  { slug: "installation-complete", name: "Formule complète", duration: "3h30", price: 120, desc: "Customisation + pose + coiffage. Notre best-seller." },
  { slug: "entretien", name: "Entretien & revitalisation", duration: "1h30", price: 45, desc: "Lavage, soin profond, remise en forme de la perruque." },
  { slug: "conseil", name: "Rendez-vous conseil", duration: "30 min", price: 0, desc: "Essai et conseils pour choisir votre perruque." },
]; // € — frais de port sous le seuil de livraison offerte
