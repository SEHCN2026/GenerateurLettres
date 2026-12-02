/* ============================================================
   MODÈLE DE LETTRE : 106
   Retraite progressive en fin d’année - demande de modification
============================================================ */

const lettre106 = {

    numero: "106",

    listeAnnees: false,

    titre: "Retraite progressive en fin d’année – demande de modification",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Retraite progressive en fin d’année – demande de modification",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.00 de la convention collective et à mon entente de retraite progressive, je vous demande une modification au pourcentage de travail pour l’année scolaire suivante. Dans les faits, pour l’année scolaire {{anneeScolaire}}, je travaillerai à {{pourcentage}} % de ma tâche, à savoir 100 % du début de l’année scolaire jusqu’au {{dateFinTravail}}, moment où je quitterai pour le reste de l’année scolaire {{anneeScolaire}}."
    ],

    formulePolitesse: "Je vous prie d’accepter, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["106"] = lettre106;