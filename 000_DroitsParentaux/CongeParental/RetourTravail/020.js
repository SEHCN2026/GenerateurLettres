
/* ============================================================
   MODÈLE DE LETTRE : 020
   Préavis pour mettre fin à la prolongation avant la date prévue
============================================================ */

const lettre020 = {

    numero: "020",

    titre: "Préavis pour mettre fin à la prolongation avant la date prévue",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "Préavis de {{delaiAvis}} jours (option « {{optionConge}} ») pour mettre fin à la prolongation avant la date prévue",

    salutation: "Monsieur,",

    paragraphes: [

        "Ma prolongation de congé de maternité (ou du congé de paternité ou du congé pour adoption, selon le cas) devait se terminer le {{dateFinCongePrevue}}. J’ai l’intention d’y mettre fin avant la date prévue. La présente est donc pour vous aviser de mon intention de retourner au travail le {{dateRetourReel}} au lieu du {{dateRetourInitialementPrevu}}, le tout conformément à la clause 5-13.27 h)."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["020"] = lettre020;
