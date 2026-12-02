
/* ============================================================
   MODÈLE DE LETTRE : 107
   Prolongation de retraite progressive
============================================================ */

const lettre107 = {

    numero: "107",

    listeAnnees: false,

    titre: "Prolongation de retraite progressive",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Prolongation de retraite progressive",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.00 de la convention collective, je vous avise de mon intention de prolonger ma retraite progressive ayant débuté le {{dateDebutRetraiteProgressive}}. Cette prolongation d’une durée de {{dureeProlongation}} portera la fin de ma retraite progressive le {{dateFinRetraiteProgressive}}.",

        "Je vous aviserai avant chaque année scolaire des modalités choisies quant à ma retraite progressive. À la fin de celle-ci, je démissionnerai et prendrai ma retraite"
    ],

    formulePolitesse: "Je vous prie d’accepter, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["107"] = lettre107;
