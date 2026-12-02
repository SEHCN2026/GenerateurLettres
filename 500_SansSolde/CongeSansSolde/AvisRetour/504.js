
/* ============================================================
   MODÈLE DE LETTRE : 504
   Avis de retour de congé sans traitement
============================================================ */

const lettre504 = {

    numero: "504",

    listeAnnees: false,

    titre: "Avis de retour de congé sans traitement",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Avis de retour de congé sans traitement",

    salutation: "Madame,",

    paragraphes: [
        "En vertu de la clause 5-15.12 de la convention collective, la présente est pour vous aviser de mon retour au travail pour la prochaine année scolaire."
    ],

    formulePolitesse: "Je vous prie d’agréer, Madame, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["504"] = lettre504;
