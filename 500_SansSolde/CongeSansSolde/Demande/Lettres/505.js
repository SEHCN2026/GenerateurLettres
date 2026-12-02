
/* ============================================================
   MODÈLE DE LETTRE : 505
   Demande de congé sans traitement pour responsabilités parentales
============================================================ */

const lettre505 = {

    numero: "505",

    listeAnnees: false,

    titre: "Demande de congé sans traitement ou de congé partiel sans traitement pour responsabilités parentales",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Demande de congé sans traitement ou de congé partiel sans traitement pour responsabilités parentales",

    salutation: "Madame,",

    paragraphes: [

        "Conformément à la clause 5-13.29, veuillez considérer la présente comme un avis :",

                `{{casePartielAnneeComplete}}\tde congé partiel sans traitement d’une année scolaire complète{{precisionPartiel505}}
{{caseCompletAnneeComplete}}\tde congé sans traitement d’une année scolaire complète{{precisionComplet505}}
{{casePartieAnnee}}\tde congé sans traitement pour une partie d’année{{precisionPartie505}}`,

        "tel qu’il est prévu à la clause 5-13.29 A) ou 5-13.29 B), parce que j’ai un enfant mineur ayant des difficultés de développement socioaffectif (ou handicapé ou malade) et que cette situation exige ma présence auprès de lui.",

        "Je désire {{regimeAssurance505}} ma participation aux régimes d’assurance collective pendant mon congé et en verser la totalité des primes, le tout conformément à la clause 5-13.28."

    ],

    formulePolitesse: "Je vous prie d’agréer, Madame, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["505"] = lettre505;
