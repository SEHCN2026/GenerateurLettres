
/* ============================================================
   MODÈLE DE LETTRE : 015-A
   Prolongation sans traitement - Option E
   Deuxième année
============================================================ */

const lettre015A = {

    numero: "015-A",

    titre: "Avis de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption (option « e ») – deuxième année",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc) G5C 0B8"
    ],

    objet: "Objet: Avis de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption (option « e ») – deuxième année",

    salutation: "Monsieur,",

    paragraphes: [

        "Conformément à la clause 5-13.27g), veuillez considérer la présente comme un avis de congé en vertu de la clause 5-13.27e), en prolongation de mon congé de maternité (ou de paternité ou d’adoption, selon le cas).",

        "Mon congé partiel sans traitement s’échelonnera sur toute l’année de travail {{anneeScolaireSuivante}}.",

        "Dans les faits, pour cette année scolaire, ce congé équivaudrait à un retour au travail à {{pourcentageAnneesSuivantes}} %.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.28.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux.",

        "Je demande aussi, le cas échéant, que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée ou resté au travail."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["015-A"] = lettre015A;
