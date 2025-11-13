import { Platform } from 'react-native'

export const API_SERVER = "https://www.zonedespros.com" //"http://192.168.1.9:8000"
//WARNING DO NOT TOUCH! CRITICAL DATA!
export const APP_VERSION_IN_STORE = {
  'APPLE_STORE': '17-10-2025', 
  'GOOGLE_PLAY_STORE': '17-10-2025'
}

export const appMainColor = (Platform.OS == "ios") ? 'rgba(230, 155, 153, 1)' : 'rgba(248, 169, 164, 1)' //"#4DD4FF"
export const lightAppMainColor = (Platform.OS == "ios") ? 'rgba(230, 155, 153, 0.7)' : 'rgba(248, 169, 164, 0.7)' //"#4DD4FF"
export const blue = (Platform.OS == "ios") ? 'rgba(60, 200, 255, 1)' : 'rgba(77, 212, 255, 1)' //"#4DD4FF"
export const gray = 'rgba(232, 232, 232, 1)' //"#E8E8E8"
export const lightBlue = (Platform.OS == "ios") ? 'rgba(172, 225, 255, 1)' : 'rgba(194, 231, 255, 1)' //"#C2E7FF"
export const green = (Platform.OS == "ios") ? 'rgba(50, 200, 40, 1)' : 'rgba(64, 214, 40, 1)' //"#40D628"


export const scrCamera = "camera"
export const expoCamera = 1
export const personalCamera = 2

export const googleMapsAPIKey = "AIzaSyAxdG6syxDqmvOBHGbtAY67MkYEJdv8OT0"

export const compressImageQuality = 0.7 //[0-1]

export const pays = [{indicatif: '+221', nom: 'Sénégal', sigle: 'sn', tel: 9, image: require('./flags/221.png')}, 
                     {indicatif: '+223', nom: 'Mali', sigle: 'ml', tel: 8, image: require('./flags/223.png')},
                     {indicatif: '+225', nom: "Côte d'ivoire", sigle: 'ci', tel: 10, image: require('./flags/225.png')},
                    {indicatif: '+226', nom: 'Burkina faso', sigle: 'bf', tel: 8, image: require('./flags/226.png')},
                    {indicatif: '+228', nom: 'Togo', sigle: 'Tg', tel: 8, image: require('./flags/228.png')},
                    {indicatif: '+229', nom: 'Bénin', sigle: 'bn', tel: 8, image: require('./flags/229.png')}]

export const globalImages = [{id: "couture-1", image: require("../assets/images/couture-1.jpeg")}
  , {id: "couture-2", image: require('../assets/images/couture-2.jpeg')}
  , {id: "chaussure-1", image: require('../assets/images/chaussure-1.jpg')}
  , {id: "chaussure-2", image: require('../assets/images/chaussure-2.jpg')}
  , {id: "montre-1", image: require('../assets/images/montre-1.jpg')}
  , {id: "montre-2", image: require('../assets/images/montre-2.jpg')}
  , {id: "default-logo", image: require('../assets/boutique-ouvert.png')}
]

export const textForNotifications = [
      "C'est l'heure du shopping, avec ZoneDesPros!", "Pas besoin de se déplacer pour visiter tes boutiques préférées avec ZoneDesPros",
      "Habilles-toi chez tes boutiques préférées avec ZoneDesPros", "Avec ZoneDesPros, tes boutiques préférées sont dans ta poche",
      "Voici les boutiques de tes Pros"
    ];

export const textSpeeches = {
  allBoutiques: {
    mapShow : ["C'est l'heure du shopping, avec ZoneDesPros!", "Pas besoin de se déplacer pour visiter une boutique avec ZoneDesPros",
        "Habilles-toi où tu veux avec ZoneDesPros", "Avec ZoneDesPros, les boutiques sont dans ta poche",
        "Cliques sur les points rouges pour visiter les boutiques"//, "", "", "", "", ""
    ],
    inviter: [
        "Tu connais des ateliers ou boutiques? Envoies-les un message d'invitation sur Whatsapp", 
        "Pour voir tes boutiques ou ateliers préférés, invites-les à nous rejoindre par Whatsapp"//, "", ""
    ]
  },
  myProsBoutiques: {
    selectionPros: [
      "Sélectionnes les numéros de tes Pros tailleurs et vendeurs parmi tes contacts pour découvrir leurs boutiques",
      "Cliques sur les numéros de tes tailleurs et autres Pros"//, "", ""
    ],
    partage: [
      "Invites tes Pros tailleurs et vendeurs à rejoindre ZoneDesPros pour visiter leurs boutiques",
      "Tes tailleurs Pros n'ont pas encore rejoins ZoneDesPros, invites-les à rejoindre l'application"//, "", ""
    ],
    listePros: [
      "C'est l'heure du shopping, avec ZoneDesPros!", "Pas besoin de se déplacer pour visiter tes boutiques préférées avec ZoneDesPros",
      "Habilles-toi chez tes boutiques préférées avec ZoneDesPros", "Avec ZoneDesPros, tes boutiques préférées sont dans ta poche",
      "Voici les boutiques de tes Pros"//, "", "", "", "", ""
    ]
  },
  showroom: [
        "Bienvenue dans la boutique de"
  ],
  plus: {
    partage: [
      "Invites ta famille à faire leur shopping avec ZoneDesPros",
      "Fais découvrir ZoneDesPros à ta famille",
      "Partage l'App par Whatsapp"//, "", "", ""
    ]
  }
};


/*export const inspiringCelebrities = [ 
  {id: 1, name: 'Nelson Mandela', lifetime: '1918-2013', achievement:  "Premier président d'Afrique du Sud, Principale figure de la lutte contre l'apartheid.", uri: 'nelson-mandela.jpg'},
  {id: 2, name: 'Nikola Tesla', lifetime: '1856-1943', achievement:'Inventeur du systéme de distribution électrique à courant alternatif, fondant les bases de la distribution électrique moderne', uri: 'nikola-tesla.jpg'},
  {id: 3, name: 'Marie Curie', lifetime: '1867-1934', achievement: 'Co-autrice de découvertes majeures en Radioactivité, avec son mari Pierre Curie, fondant les bases de la science nucléaire moderne. Auteur des découvertes des éléments polonium et radium.', uri: 'marie-curie.jpg'},
  {id: 4, name: 'Isaac Newton', lifetime: '1643-1727', achievement: 'Auteur de la formulation des lois du mouvement et de la gravitation universelle. Auteur de la démonstration de la composition multicolores de la couleur blanche grâce au prisme optique', uri: 'isaac-newton.jpg'},
  {id: 5, name: 'Cheikh Anta Diop', lifetime: '1923-1986', achievement: 'Historien, anthropologue, philosophe, auteur des théories sur l\'origine africaine des civilisations égyptiennes', uri: 'cheikh-anta-diop.jpg'},
  {id: 6, name: 'Albert Einstein', lifetime: '1879-1955', achievement: 'Développeur des théories de la relativité restreinte et générale', uri: 'albert-einstein.jpg'}, 
  {id: 7, name: 'Rosalind Franklin', lifetime: '1920-1958', achievement: 'Actrice majeure dans les recherches menant à la compréhension de la structure moléculaire de l\'ADN', uri: 'rosalind-franklin.jpg'}
];



export const LABELS_PARTIES = {
  AUTRE: {key: -1, name: "Autre"},
  UNKNOWN: {key: 0, name: "---"},
  SOUS_PARTIE: {key: 1, name: "Sous-partie"},
  CHAPITRE: {key: 2, name: "Chapitre"},
  EXO: {key: 3, name: "Exo"}
};


export const bookStates = {
  A_TRAITER: 0,
  ACCEPTE: 1,
  SUCCESS_EXECUTION: 2,
  REJETE: -1,
  PROBLEM_EXECUTION: -2
};

  
export const statusRank = {
  ELEVE: 1,
  ETUDIANT: 2,
  PROFESSEUR: 3
};

  
*/
/* export const stars = [{
  <MaterialIcons 
            name={starRating <= 3 ? "star" : "star-border"}
            size={15}
            style={
              starRating <= 3 ? styles.starSelected : styles.starUnselected
            }
          />
}] */