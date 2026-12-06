// Réglages à compléter avant la mise en ligne.
export const SITE = {
  name: "QR-Event",
  // Lien direct vers le fichier .apk (GitHub Release, Google Drive, votre serveur…)
  apkUrl: "/download/qr-event.apk",
  // Adresse de l'application web QR-Event (version navigateur)
  webAppUrl: "https://projet-qr-event-uzrp.onrender.com/",
  // Page du site qui affiche l'application web (sans quitter le site)
  webAppPath: "/app",
  // Contact support
  email: "[EMAIL_SUPPORT]",
  whatsapp: "[NUMERO_WHATSAPP]",
  // Commission prélevée par billet vendu (affichée sur la page Organisateurs)
  commission: "[COMMISSION]",
  androidMin: "Android 7.0 ou plus récent",
};

// Photos Pexels (licence Pexels : usage gratuit, attribution non obligatoire).
const px = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const PHOTOS = {
  heroConcert: px(1763075, 2400),
  outdoorShow: px(14888242),
  drummerWoman: px(30545637),
  guitarist: px(9010053),
  nightDrummer: px(32795221),
  techMeeting: px(1181361),
  chef: px(28074289),
  fans: px(33072306),
  festivalFireworks: px(3052306),
  edm: px(1190298),
  fashion: px(2170387),
};

export const NAV = [
  { href: "/evenements", label: "Événements" },
  { href: "/organisateurs", label: "Organisateurs" },
  { href: "/aide", label: "Aide" },
  { href: "/app", label: "Version web" },
];

export const CATEGORIES = [
  { slug: "concerts", title: "Concerts", text: "Afro, makossa, rap, gospel", photo: "guitarist" },
  { slug: "festivals", title: "Festivals", text: "Plein air, nuits entières", photo: "festivalFireworks" },
  { slug: "culture", title: "Culture et traditions", text: "Danse, percussions, patrimoine", photo: "drummerWoman" },
  { slug: "tech", title: "Hackathons et tech", text: "Meetups, ateliers, conférences", photo: "techMeeting" },
  { slug: "gastronomie", title: "Gastronomie", text: "Dégustations, brunchs, buffets", photo: "chef" },
  { slug: "sport", title: "Sport et supporters", text: "Matchs, tournois, fan zones", photo: "fans" },
  { slug: "mode", title: "Mode et beauté", text: "Défilés, shootings, salons", photo: "fashion" },
];

export const CITIES = [
  "Douala", "Yaoundé", "Bafoussam", "Bamenda", "Garoua", "Maroua",
  "Ngaoundéré", "Bertoua", "Ebolowa", "Buea", "Limbe", "Kribi",
  "Dschang", "Nkongsamba", "Edéa", "Kumba",
];

export const FAQ = [
  {
    group: "Participants",
    items: [
      { q: "Combien coûte l'application ?", a: "QR-Event est gratuite. Vous payez seulement les billets des événements payants ; beaucoup d'événements sont gratuits." },
      { q: "Comment payer mon billet ?", a: "Avec Orange Money ou MTN Mobile Money, directement dans l'application. Vous validez le paiement sur votre téléphone et le billet arrive aussitôt." },
      { q: "Où se trouve mon billet après l'achat ?", a: "Dans l'onglet Mes billets de l'application. Chaque billet a son propre QR code, que vous montrez à l'entrée. Pas besoin de l'imprimer." },
      { q: "Puis-je acheter plusieurs billets pour mes amis ?", a: "Oui. Chaque billet reçoit un QR code distinct ; vous pouvez montrer chaque code à l'entrée ou les partager." },
      { q: "Que faire si je change de téléphone ?", a: "Connectez-vous avec le même compte sur le nouveau téléphone : vos billets sont liés à votre compte, pas à l'appareil." },
    ],
  },
  {
    group: "Organisateurs",
    items: [
      { q: "Comment publier un événement ?", a: "Créez un compte, ouvrez Créer un événement, ajoutez la date, le lieu, la description et le prix, puis publiez. L'événement apparaît aussitôt dans la liste." },
      { q: "Comment contrôler les entrées ?", a: "Ouvrez le scanner dans l'application et visez le QR code du participant. Un billet déjà scanné est refusé, ce qui empêche les doublons et les captures d'écran partagées." },
      { q: "Combien me coûte QR-Event ?", a: "La publication est gratuite. Une commission s'applique sur les billets payants vendus ; son montant est indiqué sur la page Organisateurs." },
    ],
  },
  {
    group: "Installation",
    items: [
      { q: "Pourquoi l'application n'est-elle pas encore sur Google Play ?", a: "La publication sur Google Play est en préparation. En attendant, vous pouvez installer le fichier APK officiel depuis notre page Télécharger." },
      { q: "Android m'affiche « source inconnue », est-ce normal ?", a: "Oui, c'est le message standard pour toute application installée hors Google Play. Autorisez l'installation pour votre navigateur, une seule fois, puis relancez le fichier." },
      { q: "Existe-t-il une version iPhone ?", a: "Pas encore. Les utilisateurs d'iPhone peuvent utiliser la version web de QR-Event dans Safari en attendant." },
    ],
  },
];
