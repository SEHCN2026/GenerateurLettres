/* ============================================================
   MODÈLE DE LETTRE : 005-B
   Congé de paternité sans contrat de travail
============================================================ */

const lettre005B = {

    numero: "005-B",

    titre: "Congé de paternité sans contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé de paternité (enseignant sans contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Par la présente, conformément à la clause 5-13.21B), je vous avise que je serai en congé de paternité à compter du {{dateDebutConge}} jusqu’au {{dateFinConge}}. S’il y a lieu, pour la portion de mon congé de paternité coïncidant avec la période estivale, je vous demande de reporter ma prolongation de congé du {{dateDebutReport}} jusqu’au {{dateFinReport}}, tel que le permet l’article 81.14.1 de la Loi sur les normes du travail.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.13.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines. Je demande aussi que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais resté au travail.",

        "Au bénéfice du RQAP, veuillez me faire parvenir par retour du courrier un relevé d’emploi.",

        "Je prévois demander au RQAP le régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["005-B"] = lettre005B;