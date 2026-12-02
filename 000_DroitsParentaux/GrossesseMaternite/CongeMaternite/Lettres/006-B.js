/* ============================================================
   MODÈLE DE LETTRE : 006-B
   Congé pour adoption sans contrat de travail
============================================================ */

const lettre006B = {

    numero: "006-B",

    titre: "Congé pour adoption sans contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé pour adoption (enseignant(e) SANS contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Par la présente, conformément à la clause 5-13.24, je vous avise que je serai en congé pour adoption à compter du {{dateDebutConge}} jusqu’au {{dateFinConge}}. S’il y a lieu, pour la portion de mon congé pour adoption coïncidant avec la période estivale, je vous demande de reporter ma prolongation de congé du {{dateDebutReport}} jusqu’au {{dateFinReport}}, tel que le permet l’article 81.14.1 de la Loi sur les normes du travail.",

        "Je désire également {{regimesAssurance}} de bénéficier des régimes d’assurance qui me sont applicables et à payer ma contribution, s’il y a lieu.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines. Je demande aussi que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée ou resté au travail.",

        "Au bénéfice du RQAP, veuillez me faire parvenir par retour du courrier un relevé d’emploi.",

        "Je prévois demander au RQAP le régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["006-B"] = lettre006B;