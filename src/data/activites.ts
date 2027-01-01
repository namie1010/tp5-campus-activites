
export type Activite = {
    id: string;
    titre: string;
    categorie: string;
    lieu: string;
    description: string;
    capacite: number;
    inscrits: number;
  };
  
  export const activites: Activite[] = [
    {
      id: "a1",
      titre: "Atelier Expo",
      categorie: "atelier",
      lieu: "Salle informatique",
      description: "Atelier pratique pour découvrir Expo et React Native.",
      capacite: 12,
      inscrits: 9,
    },
    {
      id: "a2",
      titre: "Initiation Git",
      categorie: "atelier",
      lieu: "Salle 12",
      description: "Découverte de Git et des commandes essentielles.",
      capacite: 18,
      inscrits: 18,
    },
    {
      id: "a3",
      titre: "Conférence IA",
      categorie: "conference",
      lieu: "Amphithéâtre",
      description: "Conférence autour de l'intelligence artificielle.",
      capacite: 60,
      inscrits: 45,
    },
    {
      id: "a4",
      titre: "Visite laboratoire",
      categorie: "visite",
      lieu: "Laboratoire FSA",
      description: "Visite des laboratoires de la faculté.",
      capacite: 15,
      inscrits: 12,
    },
    {
      id: "a5",
      titre: "UX mobile",
      categorie: "atelier",
      lieu: "Salle multimédia",
      description: "Atelier de conception d'interfaces mobiles.",
      capacite: 20,
      inscrits: 11,
    },
    {
      id: "a6",
      titre: "Forum stages",
      categorie: "forum",
      lieu: "Hall de la faculté",
      description: "Rencontre avec des entreprises et recherche de stages.",
      capacite: 80,
      inscrits: 70,
    },
  ];
  
  export const getPlacesRestantes = (activite: Activite) =>
    activite.capacite - activite.inscrits;
  
  export const estComplete = (activite: Activite) =>
    getPlacesRestantes(activite) === 0;
  