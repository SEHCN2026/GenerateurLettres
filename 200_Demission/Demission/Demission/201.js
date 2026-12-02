/* ============================================================
   MODÈLE DE LETTRE : 201
============================================================ */

const lettre201 = {
    "numero": "201",
    "listeAnnees": false,
    "titre": "Avis officiel de démission",
    "lieuEtDate": "{{ville}}, le {{dateGeneration}}",
    "destinataire": [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8 th d"
    ],
    "objet": "OBJET : Avis officiel de démission ht d",
    "salutation": "Madame,",
    "paragraphes": [
        "La présente est pour vous aviser, conformément à la convention collective en vigueur, de ma démission comme enseignant(e) au Centre de services scolaire de l’Estuaire. fhsd",
        "Veuillez considérer ma démission effective à compter du {{derniereJourneeTravail}}. gfsd gs"
    ],
    "formulePolitesse": "Je vous remercie à l’avance et vous prie d’agréer, Madame, l’expression de mes sentiments les meilleurs. fsdg sd",
    "signature": "{{prenom}} {{nom}}",
    "copieConforme": "Xavier Hainse, SEHCN gres"
};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["201"] = lettre201;
