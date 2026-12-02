
/* ============================================================
   MODÈLE DE LETTRE : 111
   Changement de formule de retraite progressive
============================================================ */

const lettre111 = {

    numero: "111",

    listeAnnees: false,

    titre: "Changement de formule de retraite progressive",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Changement de formule de retraite progressive",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.00 de la convention collective, je vous demande de modifier mon entente de retraite progressive afin de remplacer ma formule actuelle ({{formuleActuelle}}) par la formule suivante : {{nouvelleFormule}}. Ce changement prendra effet à compter du 1er juillet {{anneeChangementOption}}."
    ],

    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["111"] = lettre111;
