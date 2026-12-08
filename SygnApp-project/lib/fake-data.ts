export type Mode = "presentiel" | "visio";
export type Role = "utilisateur" | "admin";

export type Cours = {
  id: number;
  slug: string;
  titre: string;
  description: string;
  urlVideo: string;
  images: string[];
  ordre: number;
  niveau: number;
};

export type Seance = {
  id: number;
  titre: string;
  dateHeure: string;
  lieu: string;
  mode: Mode;
  nbPlaces: number;
  intervenant: string;
  idAdmin: number;
};

export type Utilisateur = {
  id: number;
  nom: string;
  prenom: string;
  mail: string;
  mdp: string;
  role: Role;
  niveau: number;
  points: number;
  nbDeSeries: number;
  derniereConnexion: string;
  pointVie: number;
};

export type Commentaire = {
  id: number;
  contenu: string;
  datePublication: string;
  idUtilisateur: number;
  idCours: number;
  idParent: number | null;
};

const NB_NIVEAUX = 3;

const SIGNES = [
  "Bonjour", "Merci", "Famille", "Ami", "Manger", "Boire", "Maison", "École",
  "Travail", "Couleur", "Animal", "Temps", "Nombre", "Lettre", "Émotion", "Voyage",
];

const NOMS = [
  "Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand",
  "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Michel", "Garcia", "David",
];

const PRENOMS = [
  "Léa", "Lucas", "Emma", "Hugo", "Chloé", "Louis", "Inès", "Jules",
  "Zoé", "Adam", "Lina", "Nathan", "Jade", "Ethan", "Sarah", "Noah",
];

const LIEUX = ["Clermont-Ferrand", "Lyon", "Paris", "Grenoble", "Vichy"];

const COMMENTAIRES = [
  "Merci, ce signe est très clair !",
  "Pouvez-vous refaire le geste plus lentement ?",
  "Je n'arrivais pas à le retenir, la vidéo m'a bien aidé.",
  "Super cours, j'ai hâte de passer au suivant.",
  "Est-ce que ce signe change selon les régions ?",
];

/**
 * Génère `count` cours factices, toujours identiques d'un appel à l'autre.
 * Les cours sont répartis sur les niveaux 1 à 3.
 */
export function generateFakeCours(count: number): Cours[] {
  return Array.from({ length: count }, (_, i) => {
    const mot = SIGNES[(i * 7) % SIGNES.length];
    const slug = `cours-factice-${i + 1}`;
    return {
      id: 1000 + i,
      slug,
      titre: `${mot} n°${i + 1}`,
      description: "Cours généré automatiquement pour les tests.",
      urlVideo: `https://example.com/videos/${slug}.mp4`,
      images: [1, 2, 3].map((n) => `/signes/${slug}-${n}.webp`),
      ordre: Math.floor(i / NB_NIVEAUX) + 1,
      niveau: (i % NB_NIVEAUX) + 1,
    };
  });
}

/**
 * Génère `count` séances factices (une sur deux en visio).
 * Les dates sont calculées à partir d'une date fixe : pas de Date.now().
 */
export function generateFakeSeances(count: number): Seance[] {
  return Array.from({ length: count }, (_, i) => {
    const visio = i % 2 === 1;
    return {
      id: 1000 + i,
      titre: `Séance ${visio ? "visio" : "en présentiel"} n°${i + 1}`,
      dateHeure: new Date(Date.UTC(2027, 0, 5 + i * 3, 9 + (i % 8), 0)).toISOString(),
      lieu: visio ? "En ligne" : LIEUX[i % LIEUX.length],
      mode: visio ? "visio" : "presentiel",
      nbPlaces: 8 + ((i * 5) % 13),
      intervenant: `${PRENOMS[(i * 3) % PRENOMS.length]} ${NOMS[(i * 5) % NOMS.length]}`,
      idAdmin: 1000,
    };
  });
}

/**
 * Génère `count` utilisateurs factices. Le premier (id 1000) est l'admin.
 */
export function generateFakeUtilisateurs(count: number): Utilisateur[] {
  return Array.from({ length: count }, (_, i) => {
    const prenom = PRENOMS[i % PRENOMS.length];
    const nom = NOMS[(i * 5 + 3) % NOMS.length];
    return {
      id: 1000 + i,
      nom,
      prenom,
      mail: `${prenom}.${nom}${i + 1}@example.com`.toLowerCase(),
      mdp: "mot-de-passe-factice",
      role: i === 0 ? "admin" : "utilisateur",
      niveau: (i % NB_NIVEAUX) + 1,
      points: (i * 37) % 500,
      nbDeSeries: (i * 3) % 30,
      derniereConnexion: new Date(Date.UTC(2026, 11, 1 + (i % 28))).toISOString(),
      pointVie: (i % 5) + 1,
    };
  });
}

/**
 * Génère `count` commentaires factices répartis sur les cours et utilisateurs
 * fournis. Un commentaire sur quatre est une réponse au précédent.
 */
export function generateFakeCommentaires(
  count: number,
  cours: Cours[],
  utilisateurs: Utilisateur[],
): Commentaire[] {
  return Array.from({ length: count }, (_, i) => {
    const estReponse = i % 4 === 3;
    return {
      id: 1000 + i,
      contenu: COMMENTAIRES[i % COMMENTAIRES.length],
      datePublication: new Date(Date.UTC(2026, 10, 1 + (i % 30), 8 + (i % 12))).toISOString(),
      idUtilisateur: utilisateurs[(i * 7) % utilisateurs.length].id,
      idCours: cours[(i * 3) % cours.length].id,
      idParent: estReponse ? 1000 + i - 1 : null,
    };
  });
}