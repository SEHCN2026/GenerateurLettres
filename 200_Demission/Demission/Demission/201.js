
/* ============================================================
   MODÈLE DE LETTRE : 201
   Avis officiel de démission
============================================================ */

const lettre201 = {

    numero: "201",

    listeAnnees: false,

    titre: "Avis officiel de démission",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Avis officiel de démission",

    salutation: "Madame,",

    paragraphes: [
        "La présente est pour vous aviser, conformément à la convention collective en vigueur, de ma démission comme enseignant(e) au Centre de services scolaire de l’Estuaire.",

        "Veuillez considérer ma démission effective à compter du {{derniereJourneeTravail}}."
    ],

    formulePolitesse: "Je vous remercie à l’avance et vous prie d’agréer, Madame, l’expression de mes sentiments les meilleurs.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["201"] = lettre201;
