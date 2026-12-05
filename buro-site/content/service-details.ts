import type { FaqItem } from "@/content/faq";
import { ROUTES, type ServiceSlug } from "@/lib/routes";

/**
 * Contenu d'approfondissement des pages services.
 *
 * Règle : uniquement des faits vérifiés (BRIEF.md, CONTENT.md) ou des
 * explications de méthode. Aucun prix, aucun délai garanti, aucun chiffre
 * d'activité. Ce qui n'est pas connu est renvoyé au devis.
 */
export type ServiceDetail = {
  /** Titre de section des prestations sur la fiche dédiée (H2). */
  readonly offeringsTitle: string;
  /** Titre de section d'approfondissement, unique par page (H2). */
  readonly title: string;
  readonly paragraphs: readonly string[];
  /** Repères factuels affichés en liste de définitions. */
  readonly reperes: readonly { readonly label: string; readonly value: string }[];
  readonly faq: readonly FaqItem[];
  /** Maillage contextuel : 3 liens utiles vers d'autres pages du site. */
  readonly links: readonly { readonly label: string; readonly href: string; readonly text: string }[];
};

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  impression: {
    offeringsTitle: "Vente, installation et suivi de photocopieurs à Grenade",
    title: "Bien choisir son photocopieur ou multifonction",
    paragraphs: [
      "Un photocopieur se choisit sur l'usage réel, pas sur la fiche technique. Trois questions suffisent à cadrer le projet : combien de pages par mois, quels formats doivent sortir (A4 seul ou A3 pour les plans et les documents comptables), et qui doit scanner vers quoi. Le recto-verso, le chargeur de documents et le bac supplémentaire changent l'ergonomie au quotidien bien plus que la vitesse annoncée.",
      "Nous partons de cette description pour proposer un appareil neuf ou une machine d'occasion révisée dans notre atelier. L'installation comprend le raccordement au réseau, la configuration du scan vers une adresse e-mail ou un dossier partagé, les comptes utilisateurs et une prise en main avec vos équipes. Les consommables et la maintenance se suivent ensuite au comptoir de Grenade.",
    ],
    reperes: [
      { label: "Formats", value: "A4 et A3, couleur ou noir et blanc, recto-verso" },
      { label: "Matériel", value: "Neuf et occasion révisée à l'atelier" },
      { label: "Installation", value: "Réseau, scan, comptes, prise en main" },
      { label: "Zone", value: "Grenade-sur-Garonne, nord toulousain, Montauban" },
    ],
    faq: [
      {
        id: "impression-a3",
        question: "Faut-il vraiment un appareil A3 ?",
        answer:
          "Si vous imprimez des plans, des tableaux comptables ou des documents pliés, l'A3 évite le collage et les pertes de lisibilité. Si tout tient en A4, un appareil A4 compact coûte moins cher à l'achat et prend moins de place. C'est le volume et les formats réels qui décident, pas l'habitude.",
      },
      {
        id: "impression-occasion",
        question: "Une machine d'occasion est-elle fiable ?",
        answer:
          "Les appareils que nous proposons passent par l'atelier : contrôle, nettoyage et révision avant la vente. Leur état est décrit au moment de la proposition, et les pièces d'usure sont vérifiées. Le stock change vite, un appel permet de savoir ce qui est disponible.",
      },
      {
        id: "impression-installation",
        question: "Que comprend l'installation ?",
        answer:
          "Le raccordement au réseau, la configuration du scan vers e-mail ou dossier, la création des comptes utilisateurs et une prise en main avec les personnes qui utiliseront la machine. Nous restons l'interlocuteur pour les consommables et l'entretien.",
      },
    ],
    links: [
      {
        label: "Toners, papier et consommables",
        href: ROUTES.service("fournitures"),
        text: "Les références qui vont avec la machine se commandent au comptoir.",
      },
      {
        label: "Réparation d'imprimante",
        href: ROUTES.service("reparation"),
        text: "Bourrage, traces, erreur réseau : le diagnostic se fait à l'atelier ou sur site.",
      },
      {
        label: "Matériel d'occasion révisé",
        href: ROUTES.occasion,
        text: "Les multifonctions disponibles sont contrôlés avant la vente.",
      },
    ],
  },
  informatique: {
    offeringsTitle: "Équipement, réseau local et dépannage informatique",
    title: "Poste de travail et réseau de bureau, sans jargon",
    paragraphs: [
      "Un bureau de une à vingt personnes n'a pas besoin d'une infrastructure compliquée : il a besoin de postes qui démarrent, d'un partage de fichiers compréhensible et d'imprimantes que tout le monde sait utiliser. Nous fournissons les ordinateurs, les écrans, les claviers, les stations d'accueil et les périphériques, puis nous installons le réseau local, le Wi-Fi et le partage des imprimantes.",
      "Quand une machine ralentit ou tombe en panne, nous diagnostiquons avant de remplacer : réinstallation du système, remplacement d'un composant défaillant, remise en état d'un poste encore suffisant. Pour les projets serveurs ou cloud plus vastes, nous travaillons avec des partenaires spécialisés et restons votre interlocuteur pour le matériel et le dépannage courant.",
    ],
    reperes: [
      { label: "Parc", value: "Bureaux de 1 à 20 postes" },
      { label: "Matériel", value: "Postes fixes et portables, écrans, périphériques" },
      { label: "Réseau", value: "Local, Wi-Fi, partage fichiers et imprimantes" },
      { label: "Projets", value: "Serveurs et cloud avec partenaires spécialisés" },
    ],
    faq: [
      {
        id: "informatique-site",
        question: "Intervenez-vous sur place ?",
        answer:
          "Selon la panne et le matériel, l'intervention se fait à l'atelier ou chez vous, à Grenade-sur-Garonne et dans les communes voisines. Un appel permet de savoir si le déplacement est nécessaire.",
      },
      {
        id: "informatique-parc",
        question: "Reprenez-vous un parc informatique existant ?",
        answer:
          "Nous examinons le matériel en place avant de proposer un renouvellement : ce qui fonctionne reste, ce qui bloque est remplacé. Cela évite de racheter des postes dont vous n'avez pas besoin.",
      },
      {
        id: "informatique-sauvegarde",
        question: "Gérez-vous les sauvegardes ?",
        answer:
          "Nous installons et configurons des sauvegardes simples. Pour une stratégie de sauvegarde complète ou externalisée, nous vous orientons vers un partenaire spécialisé.",
      },
    ],
    links: [
      {
        label: "Réparation et maintenance",
        href: ROUTES.service("reparation"),
        text: "Un poste ne démarre plus ? Le diagnostic commence par un appel.",
      },
      {
        label: "Impression et multifonctions",
        href: ROUTES.service("impression"),
        text: "Imprimantes et multifonctions partagés sur le réseau du bureau.",
      },
      {
        label: "Nous décrire la panne",
        href: ROUTES.diagnostic,
        text: "Quelques questions pour arriver au comptoir avec les bons éléments.",
      },
    ],
  },
  mobilier: {
    offeringsTitle: "Mobilier de bureau, livraison et montage sur devis",
    title: "Aménager un bureau individuel ou un plateau complet",
    paragraphs: [
      "Le mobilier de bureau se décide en fonction du local autant que du catalogue : largeur disponible, passages, rangements, nombre de personnes à asseoir. Nous composons bureaux droits ou d'angle, sièges opérateurs, caissons, armoires, tables de réunion et banques d'accueil, pour un poste isolé comme pour un plateau complet.",
      "Nous privilégions le mobilier robuste et réparable, plutôt que des ensembles qui ne survivent pas à deux déménagements. La livraison et le montage sont organisés selon le projet, avec un devis qui précise ce qui est inclus et ce qui reste à votre charge.",
    ],
    reperes: [
      { label: "Postes", value: "Bureaux, sièges, caissons, rangements" },
      { label: "Collectif", value: "Tables de réunion, banques d'accueil" },
      { label: "Projet", value: "Un poste ou un plateau complet" },
      { label: "Logistique", value: "Livraison et montage sur devis" },
    ],
    faq: [
      {
        id: "mobilier-livraison",
        question: "La livraison et le montage sont-ils inclus ?",
        answer:
          "Ils sont chiffrés dans le devis selon le volume, l'étage et l'accessibilité du local. Le devis distingue clairement la fourniture, la livraison et le montage pour que vous sachiez ce qui est compris.",
      },
      {
        id: "mobilier-un-poste",
        question: "Équipez-vous aussi un seul bureau ?",
        answer:
          "Oui. Un bureau, un siège ou un caisson se commandent comme un plateau complet. Cela vaut aussi pour un cabinet, une association ou une création d'activité.",
      },
      {
        id: "mobilier-collectivites",
        question: "Travaillez-vous avec les collectivités ?",
        answer:
          "Oui : les collectivités font partie de nos clients, avec les TPE, PME, cabinets et associations. Le devis précise la fourniture, la livraison et le montage.",
      },
    ],
    links: [
      {
        label: "Fournitures et consommables",
        href: ROUTES.service("fournitures"),
        text: "Papeterie, classement et petits matériels pour compléter l'aménagement.",
      },
      {
        label: "L'atelier et la zone d'intervention",
        href: ROUTES.atelier,
        text: "La méthode, les engagements et la zone d'intervention autour de Grenade.",
      },
      {
        label: "Demander un devis",
        href: ROUTES.contact,
        text: "Décrivez le local et le nombre de postes, nous chiffrons l'ensemble.",
      },
    ],
  },
  fournitures: {
    offeringsTitle: "Papier, toners et cartouches vérifiés au comptoir",
    title: "Trouver la bonne référence de toner, cartouche ou papier",
    paragraphs: [
      "Une cartouche achetée de mémoire finit souvent dans un tiroir : la référence dépend du modèle exact, de la série et parfois du firmware. Nous vérifions la référence avant de commander, à partir du nom de la machine ou de la cartouche usagée que vous apportez. Papier A4 et A3, toners, cartouches, classement, archivage et petits matériels de bureau suivent le même principe.",
      "Les références courantes peuvent être retirées au comptoir de Grenade-sur-Garonne ; les autres sont commandées, avec un délai annoncé honnêtement. Pour les entreprises du secteur, une livraison locale peut être organisée : elle se cale sur vos besoins réels plutôt que sur un stock imposé.",
    ],
    reperes: [
      { label: "Papier", value: "A4, A3 et formats spéciaux" },
      { label: "Encres", value: "Toners et cartouches pour multifonctions et imprimantes" },
      { label: "Bureau", value: "Classement, archivage, petits matériels" },
      { label: "Retrait", value: "Comptoir à Grenade, livraison locale à organiser" },
    ],
    faq: [
      {
        id: "fournitures-reference",
        question: "Comment trouver la bonne référence de toner ?",
        answer:
          "Relevez le modèle exact de la machine, ou apportez la cartouche usagée au comptoir. Nous vérifions la compatibilité avant de commander : cela évite les retours et les cartouches inutilisables.",
      },
      {
        id: "fournitures-livraison",
        question: "Livrez-vous les consommables ?",
        answer:
          "Une livraison locale peut être organisée pour les entreprises du secteur, selon le volume et la fréquence. Le retrait au comptoir reste la solution la plus rapide pour une référence en stock.",
      },
      {
        id: "fournitures-papier",
        question: "Quel papier pour un multifonction ?",
        answer:
          "Un papier bureautique courant convient à la plupart des usages. Pour les impressions couleur soutenues, les supports épais ou les étiquettes, le grammage et le type de support doivent être adaptés à la machine.",
      },
    ],
    links: [
      {
        label: "Impression et multifonctions",
        href: ROUTES.service("impression"),
        text: "Choisir la machine, puis les consommables qui vont avec.",
      },
      {
        label: "Réparation et maintenance",
        href: ROUTES.service("reparation"),
        text: "Traces, bourrages ou cartouche non reconnue : le diagnostic avant le rachat.",
      },
      {
        label: "Contact et horaires",
        href: ROUTES.contact,
        text: "Le numéro du comptoir et les horaires pour vérifier une disponibilité.",
      },
    ],
  },
  reparation: {
    offeringsTitle: "Réparation de photocopieurs, imprimantes et PC toutes marques",
    title: "Diagnostiquer et réparer votre matériel de bureau",
    paragraphs: [
      "Un multifonction qui bourre, une imprimante qui laisse des traces, un ordinateur qui ne démarre plus : le premier travail est de nommer la panne. Nous diagnostiquons l'appareil, chiffrons la réparation et vous disons franchement si elle vaut le coup. Certaines pannes tiennent à une pièce d'usure, d'autres à une carte dont le remplacement coûte plus que la machine.",
      "Nous intervenons sur les multifonctions, imprimantes, ordinateurs et périphériques de bureau, toutes marques, en atelier ou sur site selon l'appareil et la panne. Le matériel vendu par Buro Conseil n'est pas le seul concerné : les machines achetées ailleurs passent aussi par l'atelier, dans la mesure des pièces et des compétences disponibles.",
    ],
    reperes: [
      { label: "Appareils", value: "Multifonctions, imprimantes, ordinateurs, périphériques" },
      { label: "Marques", value: "Toutes marques ; agréé Nashuatec et Olivetti" },
      { label: "Lieu", value: "Atelier à Grenade ou sur site selon la panne" },
      { label: "Devis", value: "Chiffrage après diagnostic, avant intervention" },
    ],
    faq: [
      {
        id: "reparation-vs-remplacement",
        question: "Faut-il réparer ou remplacer ?",
        answer:
          "Le diagnostic répond à cette question avant tout engagement. Si la réparation dépasse la valeur de la machine, nous le disons et nous regardons ensemble l'occasion révisée ou le neuf, sans vous laisser devant un devis incompréhensible.",
      },
      {
        id: "reparation-delai",
        question: "Combien de temps prend une réparation ?",
        answer:
          "Le délai dépend de la panne et de la disponibilité de la pièce. Il est confirmé après le diagnostic, pas annoncé à l'aveugle au téléphone.",
      },
      {
        id: "reparation-ailleurs",
        question: "Réparez-vous une machine achetée ailleurs ?",
        answer:
          "Oui. Nous intervenons toutes marques, y compris sur du matériel que nous n'avons pas vendu, dans la mesure des pièces et des compétences disponibles. Un appel avec le modèle et le symptôme permet de savoir si c'est réalisable.",
      },
    ],
    links: [
      {
        label: "L'atelier, la méthode et la zone",
        href: ROUTES.atelier,
        text: "Diagnostic, intervention, suivi : comment se déroule une réparation.",
      },
      {
        label: "Matériel d'occasion révisé",
        href: ROUTES.occasion,
        text: "Quand la réparation n'est plus rentable, une machine révisée prend le relais.",
      },
      {
        label: "Décrire la panne en ligne",
        href: ROUTES.diagnostic,
        text: "Quelques questions pour préparer l'appel et arriver avec les bons éléments.",
      },
    ],
  },
};
