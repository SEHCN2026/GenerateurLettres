
/* ============================================================
   MODÈLE DE LETTRE : 507
   Demande d’un congé sans traitement
============================================================ */

const lettre507 = {

    numero: "507",

    listeAnnees: false,

    titre: "Demande d’un congé sans traitement",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande d’un congé sans traitement",

    salutation: "Madame,",

    paragraphes: [
        "Conformément à la clause 5-15.05 de l’entente locale, j’aimerais obtenir un congé sans traitement d’une durée de {{duree507}}, à savoir du {{dateDebut507Texte}} jusqu’au {{dateFin507Texte}} inclusivement."
    ],

    formulePolitesse: "Dans l’attente d’une confirmation de votre part, je vous prie de recevoir, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["507"] = lettre507;
