
/* ============================================================
   MODÈLE DE LETTRE : 508
   Demande d’un congé sans traitement
============================================================ */

const lettre508 = {

    numero: "508",

    listeAnnees: false,

    titre: "Demande d’un congé sans traitement",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Geneviève Lévesque",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande d’un congé sans traitement",

    salutation: "Madame,",

    paragraphes: [
        "Conformément à la clause 5-15.08 de l’entente locale, j’aimerais obtenir un congé sans traitement du {{dateDebut508Texte}} au {{dateFin508Texte}} inclusivement.",

        "Les motifs au soutien de cette demande sont les suivants :",

        "{{motifs508}}"
    ],

    formulePolitesse: "Dans l’attente d’une confirmation de votre part, je vous prie de recevoir, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["508"] = lettre508;
