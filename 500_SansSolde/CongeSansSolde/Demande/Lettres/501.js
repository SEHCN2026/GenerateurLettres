
/* ============================================================
   MODÈLE DE LETTRE : 501
   Demande de congé sans traitement à temps plein
============================================================ */

const lettre501 = {

    numero: "501",

    listeAnnees: false,

    titre: "Demande de congé sans traitement à temps plein",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande de congé sans traitement à temps plein",

    salutation: "Madame,",

    paragraphes: [
        "En vertu de la clause 5-15.03 de la convention collective, je désire obtenir un congé sans traitement à temps plein pour l’année scolaire {{annee501}}.",

        "Je désire {{regimeAssurance501}} ma participation aux régimes d’assurance collective pendant mon congé.",

        "S’il vous plaît, me faire parvenir le formulaire prévu à cet effet pour que je puisse acquitter la prime payable dans les trente (30) jours suivant le début du congé."
    ],

    formulePolitesse: "Je vous prie de recevoir, Madame, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["501"] = lettre501;
