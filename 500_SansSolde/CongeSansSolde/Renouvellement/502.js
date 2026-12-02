
/* ============================================================
   MODÈLE DE LETTRE : 502
   Renouvellement d’un congé sans traitement
============================================================ */

const lettre502 = {

    numero: "502",

    listeAnnees: false,

    titre: "Renouvellement d’un congé sans traitement",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Renouvellement d’un congé sans traitement",

    salutation: "Madame,",

    paragraphes: [
        "Conformément à la clause 5-15.09 de l’entente locale actuelle, je désire renouveler mon congé sans traitement pour l’année scolaire {{annee502}}.",

        "Les motifs au soutien de cette demande sont les suivants :",

        "{{motifsRenouvellement}}",

        "Pendant ce congé, je désire {{regimeAssurance502}}."
    ],

    formulePolitesse: "Dans l’attente d’une confirmation de votre part, je vous prie de recevoir, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["502"] = lettre502;
