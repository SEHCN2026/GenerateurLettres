
/* ============================================================
   MODÈLE DE LETTRE : 013
   Prolongation sans traitement - Option D
============================================================ */

const lettre013 = {

    numero: "013",

    titre: "Avis de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption (option « d »)",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc) G5C 0B8"
    ],

    objet: "Objet: Avis de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption (option « d »)",

    salutation: "Monsieur,",

    paragraphes: [

        "Conformément à la clause 5-13.27g), veuillez considérer la présente comme un avis de congé sans traitement pour une partie d’année, tel qu’il est prévu à l’alinéa d) de la clause 5-13.27 en prolongation de mon congé de maternité à compter du {{dateDebutOptionD}} jusqu’au {{dateFinOptionD}}.",

        "Je désire également {{regimesAssurance}} de contribuer aux régimes d’assurance qui me sont applicables et en verser la totalité des primes, s’il y a lieu, conformément à la clause 5-13.28.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux.",

        "Je demande aussi, le cas échéant, que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée ou resté au travail."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["013"] = lettre013;
