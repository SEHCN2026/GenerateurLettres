/* ============================================================
   MODÈLE DE LETTRE : 007
   Congé d'adoption de l'enfant de la conjointe ou du conjoint
============================================================ */

const lettre007 = {

    numero: "007",

    titre: "Congé d'adoption de l'enfant de la conjointe ou du conjoint",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé d’adoption de l’enfant de la conjointe ou du conjoint",

    salutation: "Monsieur,",

    paragraphes: [
        "Par la présente, conformément à la clause 5-13.23, je vous avise que je serai absente ou absent aux fins d’adoption à compter du {{dateDebutCinqJours}} jusqu’au {{dateFinCinqJours}}, en tenant compte de sa suspension durant la période estivale ou la semaine de relâche et de sa prolongation en conséquence, le cas échéant.",

        "Le cas échéant, pour la ou les journées de cette absence qui seraient sans traitement, je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables et à payer ma contribution, s’il y a lieu.",

        "Ci-joint un document établissant la preuve de l’adoption de l'enfant le {{dateEvenement}}."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["007"] = lettre007;