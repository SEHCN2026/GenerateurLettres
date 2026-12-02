/* ============================================================
   MODÈLE DE LETTRE : 005-A
   Congé de paternité avec contrat de travail
============================================================ */

const lettre005A = {

    numero: "005-A",

    titre: "Congé de paternité avec contrat de travail",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé de paternité (enseignant avec contrat)",

    salutation: "Monsieur,",

    paragraphes: [
        "Par la présente, conformément à la clause 5-13.21B), je vous avise que je serai en congé de paternité à compter du {{dateDebutConge}} jusqu’au {{dateFinConge}}, en tenant compte de sa suspension durant la période estivale ou la semaine de relâche et de sa prolongation en conséquence, le cas échéant.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables et en verser la totalité des primes, s’il y a lieu, conformément à la clause 5-13.13.",

        "Au bénéfice du RQAP, veuillez me faire parvenir un relevé d’emploi.",

        "Ma demande s’effectue dans le cadre du régime {{regimeRQAP}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["005-A"] = lettre005A;