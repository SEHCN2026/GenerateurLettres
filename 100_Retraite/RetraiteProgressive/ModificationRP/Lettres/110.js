/* ============================================================
   MODÈLE DE LETTRE : 110
   Réduction du nombre de groupes - demande de modification
============================================================ */

const lettre110 = {

    numero: "110",

    listeAnnees: false,

    titre: "Réduction du nombre de groupes – demande de modification",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Réduction du nombre de groupes – demande de modification",

    salutation: "Madame,",

    paragraphes: [
        "Par la présente, conformément à l’article 5-21.00 de la convention collective et à mon entente de retraite progressive, je vous demande une modification au pourcentage de travail pour l’année scolaire suivante. Dans les faits, pour l’année scolaire {{anneeScolaire}}, je travaillerai à {{pourcentage}} % de ma tâche."
    ],

    formulePolitesse: "Je vous prie d’accepter, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["110"] = lettre110;