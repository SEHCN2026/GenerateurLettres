
/* ============================================================
   MODÈLE DE LETTRE : 018
   Changement d’option de prolongation sans traitement
============================================================ */

const lettre018 = {

    numero: "018",

    titre: "Avis de changement d’option de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Monsieur Félix Béland",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc) G5C 0B8"
    ],

    objet: "Objet: Avis de changement d’option de prolongation sans traitement d’un congé de maternité, de paternité ou d’adoption",

    salutation: "Monsieur,",

    paragraphes: [

        "Je suis présentement en prolongation de mon congé de maternité (de paternité ou d’adoption) en vertu de l’option {{optionActuelle}} de la clause 5-13.27.",

        "Conformément à la clause 5-13.27 i), je désire maintenant changer l’option que j’avais choisie et ma nouvelle option sera désormais la suivante l’an prochain : {{nouvelleOption}}.",

        "Cette modification prend effet à compter du {{dateEntreeVigueur}}."

    ],

    formulePolitesse: "Je vous prie d’agréer, Monsieur, mes salutations distinguées.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["018"] = lettre018;
