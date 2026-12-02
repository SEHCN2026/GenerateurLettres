/* ============================================================
   MODÈLE DE LETTRE : 001-B
   Congé de maternité sans contrat de travail
============================================================ */

const lettre001B = {

    numero: "001-B",

    titre: "Congé de maternité sans contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Préavis pour congé de maternité de 21 semaines (enseignante SANS contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.08, veuillez considérer la présente comme une demande de congé de maternité de 21 semaines prévu à la clause 5-13.05.",

        "Conformément à la clause 5-13.06, je désire répartir mon congé du {{dateDebutConge}} jusqu’au {{dateFinConge}} inclusivement. S’il y a lieu, pour la portion de mon congé de maternité coïncidant avec la période estivale, je vous demande de reporter ma prolongation de congé du {{dateDebutReport}} jusqu’au {{dateFinReport}}, tel que le permet l’article 81.14.1 de la Loi sur les normes du travail.",

        "Vous trouverez ci-joint un certificat médical (ou un rapport écrit signé par une sage-femme) attestant ma grossesse et la date prévue (ou réelle) de la naissance de mon enfant.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.13.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines. Je demande aussi que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée au travail.",

        "Par ailleurs, veuillez me faire parvenir, par retour du courrier, un relevé d’emploi au bénéfice du RQAP. Je prévois demander au RQAP le régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["001-B"] = lettre001B;