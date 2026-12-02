/* ============================================================
   MODÈLE DE LETTRE : 008
   Congé sans traitement en vue d’une adoption
============================================================ */

const lettre008 = {

    numero: "008",

    titre: "Congé sans traitement en vue d’une adoption",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de congé sans traitement en vue d’une adoption",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.26, veuillez considérer la présente comme une demande de congé sans traitement en vue d’une adoption, du {{dateDebutCongeEnVueAdoption}} jusqu’au {{dateFinCongeEnVueAdoption}}.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables et en verser la totalité des primes, s’il y a lieu.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux.",

        "Je demande aussi, le cas échéant, que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée ou resté au travail."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["008"] = lettre008;