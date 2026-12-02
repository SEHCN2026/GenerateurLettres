
const lettre004 = {

    numero: "004",

    titre: "Demande de congé à l’occasion de cinq jours payés",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé à l’occasion de {{evenement}} (cinq jours payés)",

    salutation: "Monsieur,",

    paragraphes: [
        "{{paragrapheAbsence}}",
        "{{phrasePreuve}}"
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["004"] = lettre004;
