
/* ============================================================
   MODÈLE DE LETTRE : 503
   Demande de congé partiel sans traitement (réduction de tâche)
============================================================ */

const lettre503 = {

    numero: "503",

    listeAnnees: false,

    titre: "Demande de congé partiel sans traitement (réduction de tâche)",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande de congé partiel sans traitement (réduction de tâche)",

    salutation: "Madame,",

    paragraphes: [
        "La présente constitue, conformément à la clause 5-15.04 de la convention collective, une demande de congé sans traitement à temps partiel (réduction de tâche) pour l’année scolaire {{annee503}}.",

        "Je désire que ce congé soit réparti de la façon suivante :",

        "{{repartitionTache503}}"
    ],

    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["503"] = lettre503;
