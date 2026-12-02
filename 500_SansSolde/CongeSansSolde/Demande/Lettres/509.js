
/* ============================================================
   MODÈLE DE LETTRE : 509
   Demande d’un congé sans traitement pour occuper un poste
============================================================ */

const lettre509 = {

    numero: "509",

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
        "En vertu de la clause 5-15.16 de la convention collective, je désire obtenir un congé sans traitement à temps plein pour l’année scolaire {{annee509}} afin d’occuper un poste de {{fonction509Texte}}."
    ],

    formulePolitesse: "Dans l’attente d’une confirmation de votre part, je vous prie de recevoir, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["509"] = lettre509;
