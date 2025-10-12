import * as SecureStore from 'expo-secure-store';


export const saveUserData = async (user, token) => {
  try{
      //dissociate user & eleve to avoid risk to reach the max size of a value in secure store(2048M)
      await SecureStore.setItemAsync('eleve_authorizations', JSON.stringify((user && user.eleve && user.eleve.authorizations) || null));
      await SecureStore.setItemAsync('eleve', JSON.stringify({...(user && user.eleve ? 
        {...(user.eleve), authorizations: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('professeur_nationalite', JSON.stringify((user && user.professeur && user.professeur.nationalite) || null));
      await SecureStore.setItemAsync('professeur_pays', JSON.stringify((user && user.professeur && user.professeur.pays) || null));
      await SecureStore.setItemAsync('professeur_localite', JSON.stringify((user && user.professeur && user.professeur.localite) || null));
      await SecureStore.setItemAsync('professeur_ecoles_enseignees', JSON.stringify((user && user.professeur && user.professeur.ecoles_enseignees) || null));
      await SecureStore.setItemAsync('professeur_new_ecoles_proposees', JSON.stringify((user && user.professeur && user.professeur.new_ecoles_proposees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes_validated', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes_validated) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees_validated', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees_validated) || null));
      await SecureStore.setItemAsync('professeur_references', JSON.stringify((user && user.professeur && user.professeur.references) || null));
      await SecureStore.setItemAsync('professeur_message', JSON.stringify((user && user.professeur && user.professeur.message) || null));
      await SecureStore.setItemAsync('professeur_motif_exclusion', JSON.stringify((user && user.professeur && user.professeur.motif_exclusion) || null));

      await SecureStore.setItemAsync('professeur', JSON.stringify({...(user && user.professeur ? 
        {...(user.professeur), nationalite: null, pays: null, localite: null
          , ecoles_enseignees: null, new_ecoles_proposees: null, niveaux_enseignes: null
          , matieres_enseignees: null, niveaux_enseignes_validated: null, matieres_enseignees_validated: null
          , references: null, message: null, motif_exclusion: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));
      await SecureStore.setItemAsync('token', token);
      return true;
  }catch(err){
      console.log("Problem updating userData!");
      return false;
  }
}

export const saveUser = async (user) => {
  try{
      //dissociate user & eleve to avoid risk to reach the max size of a value in secure store(2048M)
      await SecureStore.setItemAsync('eleve_authorizations', JSON.stringify((user && user.eleve && user.eleve.authorizations) || null));
      await SecureStore.setItemAsync('eleve', JSON.stringify({...(user && user.eleve ? 
        {...(user.eleve), authorizations: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('professeur_nationalite', JSON.stringify((user && user.professeur && user.professeur.nationalite) || null));
      await SecureStore.setItemAsync('professeur_pays', JSON.stringify((user && user.professeur && user.professeur.pays) || null));
      await SecureStore.setItemAsync('professeur_localite', JSON.stringify((user && user.professeur && user.professeur.localite) || null));
      await SecureStore.setItemAsync('professeur_ecoles_enseignees', JSON.stringify((user && user.professeur && user.professeur.ecoles_enseignees) || null));
      await SecureStore.setItemAsync('professeur_new_ecoles_proposees', JSON.stringify((user && user.professeur && user.professeur.new_ecoles_proposees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes_validated', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes_validated) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees_validated', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees_validated) || null));
      await SecureStore.setItemAsync('professeur_references', JSON.stringify((user && user.professeur && user.professeur.references) || null));
      await SecureStore.setItemAsync('professeur_message', JSON.stringify((user && user.professeur && user.professeur.message) || null));
      await SecureStore.setItemAsync('professeur_motif_exclusion', JSON.stringify((user && user.professeur && user.professeur.motif_exclusion) || null));

      await SecureStore.setItemAsync('professeur', JSON.stringify({...(user && user.professeur ? 
        {...(user.professeur), nationalite: null, pays: null, localite: null
          , ecoles_enseignees: null, new_ecoles_proposees: null, niveaux_enseignes: null
          , matieres_enseignees: null, niveaux_enseignes_validated: null, matieres_enseignees_validated: null
          , references: null, message: null, motif_exclusion: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));

      /*await SecureStore.setItemAsync('eleve', JSON.stringify(user.eleve));
      await SecureStore.setItemAsync('professeur', JSON.stringify(user.professeur));
      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));*/
      return true;
  }catch (err){
      console.log('Problem updating user!');
      return false;
  }
};


export const getUserData = async () => {
  try{
    //Reassociate user & eleve & professeur to form a single object   
    let user = await SecureStore.getItemAsync('user');
    let eleve = await SecureStore.getItemAsync('eleve');
    let eleve_authorizations = await SecureStore.getItemAsync('eleve_authorizations'); 
    
    let professeur = await SecureStore.getItemAsync('professeur');
    let professeur_nationalite = await SecureStore.getItemAsync('professeur_nationalite'); 
    let professeur_pays = await SecureStore.getItemAsync('professeur_pays'); 
    let professeur_localite = await SecureStore.getItemAsync('professeur_localite'); 
    let professeur_ecoles_enseignees = await SecureStore.getItemAsync('professeur_ecoles_enseignees'); 
    let professeur_new_ecoles_proposees = await SecureStore.getItemAsync('professeur_new_ecoles_proposees'); 
    let professeur_niveaux_enseignes = await SecureStore.getItemAsync('professeur_niveaux_enseignes'); 
    let professeur_matieres_enseignees = await SecureStore.getItemAsync('professeur_matieres_enseignees'); 
    let professeur_niveaux_enseignes_validated = await SecureStore.getItemAsync('professeur_niveaux_enseignes_validated'); 
    let professeur_matieres_enseignees_validated = await SecureStore.getItemAsync('professeur_matieres_enseignees_validated'); 
    let professeur_references = await SecureStore.getItemAsync('professeur_references'); 
    let professeur_message = await SecureStore.getItemAsync('professeur_message'); 
    let professeur_motif_exclusion = await SecureStore.getItemAsync('professeur_motif_exclusion'); 


 
    user = JSON.parse(user);
    eleve = JSON.parse(eleve);
    eleve_authorizations = JSON.parse(eleve_authorizations); 
    
    professeur = JSON.parse(professeur);
    professeur_nationalite = JSON.parse(professeur_nationalite); 
    professeur_pays = JSON.parse(professeur_pays); 
    professeur_localite = JSON.parse(professeur_localite); 
    professeur_ecoles_enseignees = JSON.parse(professeur_ecoles_enseignees); 
    professeur_new_ecoles_proposees = JSON.parse(professeur_new_ecoles_proposees); 
    professeur_niveaux_enseignes = JSON.parse(professeur_niveaux_enseignes); 
    professeur_matieres_enseignees = JSON.parse(professeur_matieres_enseignees); 
    professeur_niveaux_enseignes_validated = JSON.parse(professeur_niveaux_enseignes_validated); 
    professeur_matieres_enseignees_validated = JSON.parse(professeur_matieres_enseignees_validated); 
    professeur_references = JSON.parse(professeur_references); 
    professeur_message = JSON.parse(professeur_message); 
    professeur_motif_exclusion = JSON.parse(professeur_motif_exclusion); 

    user.eleve = eleve;
    user.eleve.authorizations = eleve_authorizations;

    user.professeur = professeur;
    user.professeur.nationalite = professeur_nationalite; 
    user.professeur.pays = professeur_pays;
    user.professeur.localite = professeur_localite; 
    user.professeur.ecoles_enseignees = professeur_ecoles_enseignees; 
    user.professeur.new_ecoles_proposees = professeur_new_ecoles_proposees; 
    user.professeur.niveaux_enseignes = professeur_niveaux_enseignes; 
    user.professeur.matieres_enseignees = professeur_matieres_enseignees; 
    user.professeur.niveaux_enseignes_validated = professeur_niveaux_enseignes_validated; 
    user.professeur.matieres_enseignees_validated = professeur_matieres_enseignees_validated; 
    user.professeur.references = professeur_references; 
    user.professeur.message = professeur_message; 
    user.professeur.motif_exclusion = professeur_motif_exclusion;


    let token = await SecureStore.getItemAsync('token');

    return {user: user, token: token};
  }catch(e){

    return null;
  
  }
};


export const getExpoNotificationToken = async() => {
  try{
      let expoNotifToken = await SecureStore.getItemAsync('expoNotifToken');
      let token = await SecureStore.getItemAsync('token');
      return {expoNotifToken: expoNotifToken, userToken: token};
  }catch(e){
      return null;
  }
}


export const saveExpoNotificationToken = async (token) => {
  try{
    await SecureStore.setItemAsync('expoNotifToken', token);
  }catch(err){
      console.log("Problem setting expo notif token!");
      return false;
  }
}


export const getLRUpdateVersion = async() => {
  try{
      let version = await SecureStore.getItemAsync('LAST_READ_UPDATE_VERSION_NEWS');
      return version;
  }catch(e){
      return null;
  }
}


export const saveLRUpdateVersion = async (version) => {
  try{
    await SecureStore.setItemAsync('LAST_READ_UPDATE_VERSION_NEWS', version);
  }catch(err){
      console.log("Problem setting last update version!");
      return false;
  }
}
