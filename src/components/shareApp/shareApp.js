import React from "react"
import {Share, Alert} from 'react-native';

/* <> </> */

const ShareApp = ({username, linkPlayStore, linkAppStore}) => {
    
    /*const linkPlayStore = "https://play.google.com/store/apps/details?id=<package_name>";
    const linkAppStore = "https://apps.apple.com/<country>/app/<app–name>/id<app-ID>";
    const linkPlayStore = "https://play.google.com/store/apps/details?id=org.telegram.messenger";
    const linkAppStore = "https://apps.apple.com/sn/app/snapchat/id447188370?l=fr";*/

    let message = "";

    if (username) {
      message += "De " + username +",\n\n";
    }

    message += "Télécharges l'app Ecolux \n\nL' application Ecolux nous permet de partager des corrections d'exercices de Maths, Physique-Chimie, SVT, ... avec les élèves et étudiants du monde. Téléchargez l'appli et bénéficiez du savoir des élèves du monde entier.\n\n";
    message += "Téléchargez l'app sur Play Store ou App Store:\n";
    if (linkPlayStore) { 
      message += "=> Play Store: "+ linkPlayStore + "\n\n";
    }else{
      message += "=> Play Store: Bientôt disponible!\n\n";
    }

    if (linkAppStore) {
      message += "=> App Store: "+ linkAppStore + "\n\n";
    }else{
      message += "=> App Store: Bientôt disponible!\n\n";
    }

    const onShare = async () => {
        try {
          const result = await Share.share({
            message: message,
          });

        } catch (error) {
          Alert.alert(error.message);
        }
    }

    return onShare();
} 

export default ShareApp;