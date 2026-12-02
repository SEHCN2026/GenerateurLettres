
/* ============================================================
   MODÈLE DE LETTRE : 102
   Retraite progressive répartie - demande initiale
============================================================ */

const lettre102 = {

    numero: "102",

    listeAnnees: true,

    titre: "Retraite progressive répartie – demande initiale",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Retraite progressive répartie – demande initiale",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.00 de la convention collective, je vous avise de mon intention de me prévaloir d’une retraite progressive répartie sur 5 années et commençant au début de l’année scolaire {{anneeScolaireDebut}}.",

        "Pendant la durée de l’entente, je travaillerai aux pourcentages suivants :",

        "{{annee1}}",
        "{{annee2}}",
        "{{annee3}}",
        "{{annee4}}",
        "{{annee5}}",

        "Advenant une demande de modification du pourcentage travaillé, je vous ferai parvenir, avant le 1er avril précédant, une lettre de demande de modification.",

        "À la fin de cette retraite progressive, je démissionnerai et prendrai ma retraite"
    ],

    formulePolitesse: "Je vous prie d’accepter, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["102"] = lettre102;
