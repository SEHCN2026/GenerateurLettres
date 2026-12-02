
/* ============================================================
   MODÈLE DE LETTRE : 104
   Demande de modification des données de participation au RREGOP
============================================================ */

const lettre104 = {

    numero: "104",

    titre: "Demande de modification des données de participation au RREGOP – RSP-291",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Demande de modification des données de participation au RREGOP – RSP-291",

    salutation: "Madame,",

    paragraphes: [
        "Veuillez considérer la présente comme une demande de modification de mes données de participation au RREGOP relativement à ma période d’absence précédant ou suivant la naissance ou l’adoption de mon enfant survenue le {{dateEvenement}}.",

        "En effet, je désire me voir reconnaître mon service au RREGOP sur la base de tous les emplois que j’ai occupés au cours des 52 semaines précédant mon congé ou sur la base de mon contrat de travail en vigueur à l’époque, s’il était plus avantageux. Cette reconnaissance de service s’appliquant autant pour la durée de mon retrait préventif, de mon congé de maternité ou de paternité ou d’adoption, que pour la période de prolongation de congé parental qui a suivi.",

        "À l’appui de cette demande, veuillez trouver ci-joint l’acte de naissance de mon enfant ou la preuve de ma demande d’adoption."
    ],

    formulePolitesse: "Je vous prie d’agréer, Madame, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN",

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["104"] = lettre104;
