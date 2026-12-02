/* ============================================================
   MODÈLE DE LETTRE : 006-A
   Congé pour adoption avec contrat de travail
============================================================ */

const lettre006A = {

    numero: "006-A",

    titre: "Congé pour adoption avec contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé pour adoption (enseignant(e) avec contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.24, je vous avise que je prendrai le congé pour adoption de cinq semaines à compter du {{dateDebutConge}} jusqu’au {{dateFinConge}}, en tenant compte de sa suspension durant la période estivale ou la semaine de relâche et de sa prolongation en conséquence, le cas échéant.",

        "Je désire également {{regimesAssurance}} de bénéficier des régimes d’assurance qui me sont applicables et à payer ma contribution, s’il y a lieu.",

        "Au bénéfice du RQAP, veuillez me faire parvenir par retour du courrier un relevé d’emploi.",

        "Je prévois demander au RQAP le régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["006-A"] = lettre006A;