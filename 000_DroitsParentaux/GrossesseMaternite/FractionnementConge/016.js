
/* ============================================================
   MODÈLE DE LETTRE : 016
   Fractionnement du congé de maternité
============================================================ */

const lettre016 = {

    numero: "016",

    titre: "Demande de fractionnement du congé de maternité",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Fractionnement du congé de maternité",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.07B), veuillez considérer la présente comme une demande de fractionnement de mon congé de maternité, et ce, jusqu’à la fin de l’hospitalisation de mon enfant.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables et en verser, s’il y a lieu, la totalité des primes conformément à la clause 5-13.28."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["016"] = lettre016;
