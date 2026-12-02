
/* ============================================================
   MODÈLE DE LETTRE : 015
   Prolongation sans traitement - Option E
============================================================ */

const lettre015 = {

    numero: "015",

    titre: "Avis de prolongation sans traitement d’un congé de maternité (option « e »)",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc) G5C 0B8"
    ],

    objet: "Objet: Avis de prolongation sans traitement d’un congé de maternité (option « e »)",

    salutation: "Monsieur,",

    paragraphes: [

        "Conformément à la clause 5-13.27g), veuillez considérer la présente comme un avis de congé sans traitement complet en vertu de la clause 5-13.27e), en prolongation de mon congé de maternité (ou de paternité ou d’adoption, selon le cas) à compter du {{dateDebutOptionE}} jusqu’au {{dateFinOptionE}}.",

        "Je vous informe également de mon intention de prolonger ce congé sans solde à temps partiel pour toute l’année scolaire suivante ({{anneeScolaireOptionE}}). Dans les faits, pour cette année scolaire, ce congé équivaudrait à un retour au travail à {{pourcentageOptionE}} %.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables et, s’il y a lieu, en verser la totalité des primes conformément à la clause 5-13.28.",

        "De plus, le cas échéant, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux.",

        "Je demande aussi, le cas échéant, que me soit reconnue mon expérience durant mon congé sur la base de tous les emplois que j’ai occupés au cours des 52 dernières semaines ou sur la base de mon contrat de travail actuel, s’il est plus avantageux, et qu’à la fin de ce congé me soit accordé le salaire auquel j’aurais eu droit si j’étais restée ou resté au travail."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["015"] = lettre015;
