
/* ============================================================
   MODÈLE DE LETTRE : 019
   Préavis de retour à la date prévue
============================================================ */

const lettre019 = {

    numero: "019",

    titre: "Préavis de retour à la date prévue",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Préavis de retour à la date prévue",

    salutation: "Monsieur,",

    paragraphes: [

        "Étant donné que mon congé sans traitement se termine le {{dateFinConge}}, la présente est pour vous aviser, conformément à la clause 5-13.27 h), de mon intention de retourner au travail le {{dateRetourTravail}}."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["019"] = lettre019;
