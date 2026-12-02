/* ============================================================
   MODÈLE DE LETTRE : 002
   Congé de maternité – cas non admissible au RQAP
============================================================ */

const lettre002 = {

    numero: "002",

    titre: "Congé de maternité – cas non admissible au RQAP",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Préavis pour congé de maternité (cas non admissible au RQAP)",

    salutation: "Monsieur,",

    paragraphes: [
        "Conformément à la clause 5-13.08, veuillez considérer la présente comme une demande de congé de maternité de 20 semaines prévu à la clause 5-13.05.",

        "Conformément à la clause 5-13.06, je désire répartir mon congé du {{dateDebutConge}} au {{dateFinConge}} inclusivement. À l’intérieur de ces 20 semaines, je désire que les 12 semaines d’indemnité me soient versées du {{dateDebutIndemnite}} au {{dateFinIndemnite}} inclusivement. Vous trouverez ci-joint un certificat médical (ou un rapport écrit signé par une sage-femme) attestant ma grossesse et la date prévue (ou réelle) de la naissance de mon enfant.",

        "Je désire également {{regimesAssurance}} de participer aux régimes d’assurance qui me sont applicables, le tout conformément à la clause 5-13.13.",

        "Par ailleurs, veuillez me faire parvenir à la fin du versement des 12 semaines d’indemnité un relevé d’emploi au bénéfice du RQAP."
    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["002"] = lettre002;