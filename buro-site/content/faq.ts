export type FaqItem = {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
};

export const faq: readonly FaqItem[] = [
  {
    id: "machines",
    question: "Quels appareils réparez-vous ?",
    answer:
      "Nous intervenons sur les multifonctions, imprimantes, ordinateurs et périphériques de bureau, toutes marques. Le diagnostic se fait à l'atelier ou sur site selon l'appareil et la panne.",
  },
  {
    id: "agrements",
    question: "Êtes-vous agréé par des fabricants ?",
    answer:
      "Buro Conseil est distributeur agréé Nashuatec et Olivetti. Pour les autres marques, nous assurons le diagnostic et la réparation dans la mesure des pièces et des compétences disponibles.",
  },
  {
    id: "zone",
    question: "Où intervenez-vous ?",
    answer:
      "Nous sommes installés à Grenade-sur-Garonne et nous nous déplaçons dans les communes voisines, le nord toulousain et le secteur de Montauban, selon la demande.",
  },
  {
    id: "horaires",
    question: "Quels sont vos horaires d'ouverture ?",
    answer:
      "Le comptoir est ouvert du lundi au vendredi, de 8h30 à 12h et de 14h à 17h30. Un appel avant de passer permet de vérifier la disponibilité d'un technicien.",
  },
  {
    id: "devis",
    question: "Comment obtenir un devis ?",
    answer:
      "Appelez-nous au 05 61 82 88 39, écrivez à buro.conseil@buroconseil.fr ou passez au comptoir. Décrivez l'usage, le volume et le matériel existant : nous vérifions ce qui est adapté avant de chiffrer.",
  },
  {
    id: "occasion",
    question: "Vendez-vous du matériel d'occasion ?",
    answer:
      "Oui. Les appareils d'occasion sont contrôlés avant la vente et leur état est précisé au moment de la vente. Les disponibilités changent vite : appelez-nous pour connaître le matériel présent.",
  },
  {
    id: "consommables",
    question: "Puis-je acheter des consommables sans passer commande en ligne ?",
    answer:
      "Oui. Nous pouvons fournir les références courantes : papier, toners et cartouches. Appelez-nous avec la référence de la machine, nous vérifions la disponibilité et vous indiquons le retrait au comptoir ou la livraison locale.",
  },
  {
    id: "formulaire",
    question: "Le formulaire de contact envoie-t-il mes données ?",
    answer:
      "Non. Le formulaire prépare directement un e-mail dans votre logiciel de messagerie, que vous restez libre d'envoyer. Aucune donnée n'est transmise à un serveur tiers et aucun cookie de mesure n'est déposé.",
  },
  {
    id: "mobilier",
    question: "Équipez-vous aussi les bureaux en mobilier ?",
    answer:
      "Oui : bureaux, sièges, caissons, armoires, tables de réunion et banques d'accueil. La livraison et le montage peuvent être organisés, pour un poste comme pour un plateau complet.",
  },
];
