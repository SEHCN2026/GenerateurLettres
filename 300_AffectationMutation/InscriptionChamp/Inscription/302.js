/* ============================================================
   MODÈLE DE LETTRE : 302
   Demande de changement de champ – liste de priorité d'emploi
============================================================ */

const lettre302 = {

    numero: "302",

    listeAnnees: false,

    titre: "Demande de changement de champ – liste de priorité d'emploi",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande de changement de champ (liste de priorité d’emploi)",

    salutation: "Madame,",

    paragraphes: [
        "En vertu de la clause 5-1.14 2 B) de l’entente locale, je vous informe que je désire changer de champ pour mon inscription sur la liste de priorité d’emploi. Puisque je suis formé(e) au {{champActuel}}, je souhaite que les heures effectuées lors du contrat au {{nouveauChamp}} au cours de l’année scolaire {{anneeScolaire}} soient comptabilisées dans mon champ de formation.",

        "Je vous remercie à l’avance et vous prie d’agréer, Madame, l’expression de mes sentiments les meilleurs."
    ],

    formulePolitesse: "",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["302"] = lettre302;