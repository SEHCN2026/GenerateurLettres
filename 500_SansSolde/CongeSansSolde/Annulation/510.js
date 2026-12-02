
/* ============================================================
   MODÈLE DE LETTRE : 510
   Annulation de congé sans traitement
============================================================ */

const lettre510 = {

    numero: "510",

    listeAnnees: false,

    titre: "Annulation de congé sans traitement",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Annulation de congé sans traitement",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-15.13 de la convention collective, je vous demande d’annuler mon congé sans traitement en raison de circonstances hors de mon contrôle. Cette annulation prend effet le {{dateAnnulation}}."
    ],

    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["510"] = lettre510;
