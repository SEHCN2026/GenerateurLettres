
/* ============================================================
   MODÈLE DE LETTRE : 108
   Annulation de retraite progressive
============================================================ */

const lettre108 = {

    numero: "108",

    listeAnnees: false,

    titre: "Annulation de retraite progressive",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Annulation de retraite progressive",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.18 de la convention collective, je vous demande de mettre fin à mon entente de retraite progressive. Cette annulation prend effet à compter de l’année scolaire {{anneeScolaireAnnulation}}."
    ],

    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["108"] = lettre108;
