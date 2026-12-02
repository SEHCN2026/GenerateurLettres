/* ============================================================
   MODÈLE DE LETTRE : 402
   Annulation de congé sabbatique à traitement différé
============================================================ */

const lettre402 = {

    numero: "402",

    listeAnnees: false,

    titre: "Annulation de congé sabbatique à traitement différé",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Annulation de congé sabbatique à traitement différé",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-17.00 de la convention collective, je vous demande d’annuler mon congé sabbatique à traitement différé dont le contrat débutait le {{dateDebutContrat}}."
    ],

    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["402"] = lettre402;