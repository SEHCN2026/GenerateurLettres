/* ============================================================
   MODÈLE DE LETTRE : 001-A
   Congé de maternité avec contrat de travail
============================================================ */

const lettre001A = {

    numero: "001-A",

    titre: "Congé de maternité avec contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Préavis pour congé de maternité de 21 semaines (enseignante AVEC contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.08, veuillez considérer la présente comme une demande de congé de maternité de 21 semaines prévu à la clause 5-13.05.",

        "Conformément à la clause 5-13.06, je désire répartir mon congé du {{dateDebutConge}} jusqu’au {{dateFinConge}} inclusivement, en tenant compte de sa suspension durant la période estivale ou la semaine de relâche et de sa prolongation en conséquence, le cas échéant. Vous trouverez ci-joint un certificat médical (ou un rapport écrit signé par une sage-femme) attestant ma grossesse et la date prévue (ou réelle) de la naissance de mon enfant.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.13.",

        "Par ailleurs, veuillez me faire parvenir, par retour du courrier, un relevé d’emploi au bénéfice du RQAP. Je prévois demander au RQAP le régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["001-A"] = lettre001A;