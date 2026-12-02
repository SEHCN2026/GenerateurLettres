
/* ============================================================
   MODÈLE DE LETTRE : 021
   Maintien des droits et avantages durant un retrait préventif
============================================================ */

const lettre021 = {

    numero: "021",

    titre: "Demande de maintien des droits et avantages durant un retrait préventif",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de maintien des droits et avantages durant un retrait préventif",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément aux clauses 5-13.18 et 5-13.13, veuillez considérer la présente comme une demande de conserver tous les avantages liés à tous les emplois que j’ai occupés au cours des 52 dernières semaines ou à mon contrat de travail actuel, s’il est plus avantageux.",

        "Je désire notamment me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux.",

        "De plus, je demande que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée au travail.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.13."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["021"] = lettre021;
