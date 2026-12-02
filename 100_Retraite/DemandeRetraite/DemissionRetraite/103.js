
/* ============================================================
   MODÈLE DE LETTRE : 103
   Avis officiel de démission aux fins de retraite
============================================================ */

const lettre103 = {

    numero: "103",

    listeAnnees: false,

    titre: "Avis officiel de démission aux fins de retraite",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Avis officiel de démission aux fins de retraite",

    salutation: "Madame,",

    paragraphes: [
        "La présente est pour vous aviser, conformément à la convention collective en vigueur, de ma démission comme enseignant(e) au Centre de services scolaire de l’Estuaire pour fins de retraite.",

        "Ma dernière journée de travail sera le {{derniereJourneeTravail}}. Je serai donc à la retraite à compter du lendemain, soit le {{dateDebutRetraite}}, suivant confirmation de mon admissibilité à la pension pour cette date par Retraite Québec."
    ],

    formulePolitesse: "Veuillez agréer, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["103"] = lettre103;
