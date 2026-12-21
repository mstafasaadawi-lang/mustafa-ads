// RÉGLAGES DU SITE : c'est le seul fichier à modifier pour le numéro, les horaires, les prix et les avis.
// Garder les guillemets et les virgules.
const REGLAGES = {

// true : le mot « Proposition » s'affiche en haut. false : il disparaît.
proposition: true,

// Numéro WhatsApp : format international, sans + ni espaces
whatsapp: "212664295287",
telephone: "06 64 29 52 87",
message:   "Bonjour Mç Tabia, je voudrais passer une commande. Vous pouvez me répondre ici ?",
messageAr: "السلام عليكم Mç Tabia، بغيت ندير واحد الطلب. واش ممكن تجاوبوني هنا؟",

adresse: "8FQX+42V, Aït Melloul 80000",
itineraire: "https://www.google.com/maps/dir/?api=1&destination=30.3380704,-9.502693",
avisGoogle: "https://www.google.com/maps/search/?api=1&query=M%C3%A7%20Tabia&query_place_id=ChIJ6YdP7VvHsw0RFom_9QDYi1g",
note: "4,6",
nombreAvis: "500",

// Horaires, heure du Maroc. null = fermé. "00:00" = minuit.
horaires: {
  lundi:    ["08:00", "00:00"],
  mardi:    ["08:00", "00:00"],
  mercredi: null,
  jeudi:    ["08:00", "00:00"],
  vendredi: ["08:00", "00:00"],
  samedi:   ["08:00", "00:00"],
  dimanche: ["08:00", "00:00"]
},

// Prix en dirhams. Pizzas : prix S puis prix G.
carte: [
  { titre: "Plats principaux", ar: "الأطباق", plats: [
    ["Émincé de poulet", 55], ["Tabi3a kafta", 68], ["Filet de poulet sauce citron", 65],
    ["Chicken with honey and garlic", 60], ["Mt kafta", 58], ["Wok de poulet", 65],
    ["Wok de calamar", 75], ["Cordon bleu", 58], ["Cordon bleu Tabi3a", 68] ] },
  { titre: "Accompagnements", ar: "المرافقات", texte: "Pâtes, riz, frites, purée, légumes sautés",
    plats: [ ["Extra", 8], ["Potatoes", 15] ] },
  { titre: "Pizzas", ar: "البيتزا", tailles: ["S", "G"], plats: [
    ["Dinde", 38, 48], ["Margarita", 25, 38], ["4 saisons", 44, 57], ["4 fromages", 38, 48],
    ["Thon", 34, 46], ["Viande hachée", 38, 48], ["Fruits de mer", 44, 58], ["Végétarienne", 28, 40] ] },
  { titre: "Pasticcio", ar: "باستيتشيو", plats: [
    ["Pasticcio poulet", 35], ["Pasticcio mixte", 40], ["Pasticcio viande hachée", 38], ["Pasticcio escalope", 38], ["Pasticcio fruits de mer", 42] ] },
  { titre: "Burgers", ar: "البرغر", plats: [ ["Crispy burger beef", 48], ["Crispy burger chicken", 48] ] },
  { titre: "Sandwiches", ar: "السندويتشات", plats: [ ["Sandwich tender", 42], ["Sandwich poulet avocat", 31] ] },
  { titre: "Tacos", ar: "الطاكوس", plats: [ ["Tacos Tabi3a", 38], ["Tacos avocat", 45] ] },
  { titre: "Rolls", ar: "الرولز", plats: [
    ["Rolls dinde", 37], ["Rolls escalope", 39], ["Rolls mixte", 41], ["Rolls fruits de mer", 40] ] },
  { titre: "Wraps", ar: "الراپ", plats: [ ["Wrap escalope", 40], ["Wrap mixte", 42] ] },
  { titre: "Salades", ar: "السلطات", plats: [
    ["Salade avocat aux crevettes", 39], ["Salade fruits de mer", 47], ["Salade Mç Tabi3a", 43], ["Salade crudités", 37],
    ["Salade royal Mç Tabi3a", 56], ["Salade Mt royal", 60], ["Salade mexicaine au thon", 34], ["Salade mexicaine au poulet", 37] ] },
  { titre: "Jus", ar: "العصائر", plats: [
    ["Soussi avec lait", 22], ["Soussi avec orange", 24], ["Detox", 24], ["Sahara", 24],
    ["Avocat avec lait", 21], ["Avocat avec orange", 23], ["Avocat avec fruits secs", 24],
    ["Spécial Mç Tabi3a", 25], ["Jus d’orange", 15], ["Panaché", 22], ["Mojito", 22], ["Jus d’ananas", 22] ] }
],

// Avis Google recopiés mot pour mot (relevés le 21 décembre 2026)
avis: [
  {"prenom": "Regis", "date": "novembre 2026", "texte": "Génial. L'essentiel recherché : un repas au top...mais ce n'est pas tout. L'ambiance vous dépayse, l'accueil de l'equipe est encore plus chaleureux que ce que savent vous faire ressentir les bons marocains.\nMais au delà de tout ça, le patron vous accueille comme sa famille.\nAllez y les yeux fermés."},
  {"prenom": "Elise", "date": "décembre 2025", "texte": "Excellent : l’endroit est cozy, l’accueil chaleureux et le plus important la nourriture est délicieuse. Je recommande tout particulièrement le cordon bleu, super rapport qualité prix !!"},
  {"prenom": "Brahim", "date": "août 2025", "texte": "Très bon restaurant ! La nourriture était délicieuse et le personnel vraiment serviable. Après mon repas, ils m’ont même offert un verre de thé et des gâteaux un geste très apprécié. Je recommande vivement !"},
  {"prenom": "Fred", "date": "mai 2026", "texte": "Tout était parfait. Le patron est d’une gentillesse extrême et de très bons conseils. Le lieu est très agréable et vous emmène à la détente. Les plats sont délicieux et les assiettes sont abondantes. Tout est fait maison. Le Jus de fruit, le cordon bleu et le Wok étaient délicieux. Merci encore"},
  {"prenom": "Caroline", "date": "avril 2026", "texte": "Cuisine délicieuse! Des plats originaux inspirés de la cuisine traditionnelle et actuelle. Nous avons adoré. Bonne ambiance. Décoration inspirée de la région d’Essaouira, faites intégralement par le gérant. Nous avons passé un très bon moment. Merci!"},
  {"prenom": "Jihane", "date": "mai 2026", "texte": "En voyage à Agadir, nous cherchions un endroit ou manger a proximité de l’aéroport. Nous avons passé un moment incroyable chez Mc Tabia. Service rapide, personnel très accueillant. Les plats étaient très savoureux et les portions généreuses pour des prix très raisonnables. L’ambiance est aussi très chaleureuse, nous reviendrons certainement."},
  {"prenom": "Larbi", "date": "septembre 2025", "texte": "Un endroit exceptionnel. Le proprio aime ce qu’il fait et aime recevoir. Sa nourriture est à la fois généreuse et bonne. Sa salade Tabia est incroyable…."},
  {"prenom": "Stella", "date": "octobre 2026", "texte": "Personnel très sympathique, très très bon repas je recommande beaucoup !"}
]
};
