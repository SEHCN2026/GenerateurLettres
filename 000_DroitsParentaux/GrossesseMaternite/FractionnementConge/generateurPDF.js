
/* ============================================================
   GÉNÉRATEUR DE PDF
============================================================ */


/* ============================================================
   COORDONNÉES DE L'ORGANISATION
============================================================ */

const COORDONNEES_ORGANISATION = {

    nomLigne1: "Syndicat de l'enseignement de la",

    nomLigne2: "Haute Côte-Nord",

    telephone: "418-589-9824",

    telephoneSansFrais: "1-866-789-9824",

    adresse: "303, rue de Puyjalon",

    siteInternet: "www.sehcn.com",

    ville: "Baie-Comeau (Québec)",

    codePostal: "G5C 1M4",

    courriel: "info@sehcn.com"

};


/* ============================================================
   REMPLACEMENT DES VARIABLES
============================================================ */

function remplacerVariables(contenu, donnees) {

    if (typeof contenu === "string") {

        return contenu.replace(/\{\{(.*?)\}\}/g, (correspondance, variable) => {

            if (!(variable in donnees)) {
                throw new Error(
                    `La variable "${variable}" est absente des données.`
                );
            }

            return String(donnees[variable] ?? "");
        });
    }

    if (Array.isArray(contenu)) {

        return contenu.map(element =>
            remplacerVariables(element, donnees)
        );
    }

    if (contenu !== null && typeof contenu === "object") {

        const resultat = {};

        Object.keys(contenu).forEach(cle => {

            resultat[cle] = remplacerVariables(
                contenu[cle],
                donnees
            );
        });

        return resultat;
    }

    return contenu;
}


/* ============================================================
   CHARGEMENT DES MODÈLES
============================================================ */

function chargerModeleLettre(numero, donnees) {

    const modele = window.MODELES_LETTRES?.[numero];

    if (!modele) {
        throw new Error(
            `Le modèle de lettre ${numero} n'a pas été chargé. Vérifiez sa balise script dans index.html.`
        );
    }

    return remplacerVariables(modele, donnees);
}


/* ============================================================
   PRÉPARATION DES LETTRES APPLICABLES
============================================================ */

function preparerLettresApplicables(numeros, donnees) {

    return numeros.map(numero =>
        chargerModeleLettre(numero, donnees)
    );
}


/* ============================================================
   CONFIGURATION DE LA POLICE helvetica
============================================================ */

function configurerPolicePDF(documentPDF) {

    documentPDF.setFont("helvetica", "normal");

}


/* ============================================================
   AJOUT D'UN BLOC DE TEXTE AU PDF
============================================================ */

function ajouterBlocTexte(
    documentPDF,
    texte,
    x,
    y,
    largeur,
    taille = 10.5,
    interligne = 5
) {

    documentPDF.setFontSize(taille);

    const lignes = documentPDF.splitTextToSize(
        texte,
        largeur
    );

    const hauteurBloc = lignes.length * interligne;

    if (y + hauteurBloc > 270) {

        documentPDF.addPage();
        y = 25;
    }

    documentPDF.text(
        lignes,
        x,
        y,
	{
	    align: "justify",
	    maxWidth: largeur
	}
    );

    return y + hauteurBloc;
}


/* ============================================================
   AJOUT DES ICÔNES À L'EN-TÊTE
============================================================ */

function ajouterIconePDF(documentPDF, type, x, y) {

    documentPDF.setDrawColor(70);
    documentPDF.setLineWidth(0.2);

    /* --------------------------------------------------------
       TÉLÉPHONE
    -------------------------------------------------------- */

    if (type === "telephone") {

        documentPDF.setFont("helvetica", "normal");
        documentPDF.setFontSize(8);
	documentPDF.text("Tél.", x, y + 1);
    }

    /* --------------------------------------------------------
       GLOBE TERRESTRE
    -------------------------------------------------------- */

    else if (type === "globe") {

        documentPDF.circle(x + 1, y + 1, 1);

        documentPDF.ellipse(
            x + 1,
            y + 1,
            0.45,
            1
        );

        documentPDF.line(
            x,
            y + 1,
            x + 2,
            y + 1
        );
    }

    /* --------------------------------------------------------
       COURRIEL
    -------------------------------------------------------- */

    else if (type === "courriel") {

        documentPDF.rect(
            x,
            y + 0.2,
            2.2,
            1.5
        );

        documentPDF.line(
            x,
            y + 0.2,
            x + 1.1,
            y + 1
        );

        documentPDF.line(
            x + 2.2,
            y + 0.2,
            x + 1.1,
            y + 1
        );
    }
}


/* ============================================================
   AJOUT DE L'EN-TÊTE
============================================================ */

function ajouterEntetePDF(documentPDF) {

    const coordonnees = COORDONNEES_ORGANISATION;

    const largeurPage = 215.9;
    const margeGauche = 25;
    const margeDroite = 25;

    const xDroite = largeurPage - margeDroite;

    /* --------------------------------------------------------
       LOGO À GAUCHE
    -------------------------------------------------------- */

    const logo = document.getElementById("logoPDF");

    if (logo && logo.complete && logo.naturalWidth > 0) {

        const ratio = logo.naturalWidth / logo.naturalHeight;

        const largeurMax = 27;
        const hauteurMax = 19;

        let largeur = largeurMax;
        let hauteur = largeur / ratio;

        if (hauteur > hauteurMax) {

            hauteur = hauteurMax;
            largeur = hauteur * ratio;

        }

        documentPDF.addImage(
            logo,
            "PNG",
            margeGauche,
            22 - (hauteur / 2),
            largeur,
            hauteur
        );

    }

    /* --------------------------------------------------------
       NOM DE L'ORGANISATION
    -------------------------------------------------------- */

    const xTexte = (55 + xDroite) / 2;

    documentPDF.setFont("helvetica", "bold");
    documentPDF.setFontSize(12);

    documentPDF.text(
        coordonnees.nomLigne1 + " " + coordonnees.nomLigne2,
        xTexte,
        13,
	{ align: "center" }
    );

    /* --------------------------------------------------------
       COORDONNÉES : DEUX COLONNES
    -------------------------------------------------------- */

    const xGauche = 55;

    const yDepart = 21;
    const espacement = 4;

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(8);

    const lignesGauche = [
        coordonnees.adresse,
        coordonnees.ville,
	coordonnees.codePostal
    ];

    const lignesDroite = [
        ["telephone", coordonnees.telephone],
        ["telephone", coordonnees.telephoneSansFrais],
        ["globe", coordonnees.siteInternet],
        ["courriel", coordonnees.courriel]
    ];

    /* Colonne de gauche */

    lignesGauche.forEach((texte, index) => {

        const y = yDepart + (index * espacement);

        documentPDF.text(
            texte,
            xGauche,
            y
        );

    });

    /* Colonne de droite */

    lignesDroite.forEach((ligne, index) => {

        const y = yDepart + (index * espacement);

        documentPDF.setFont("helvetica", "normal");
        documentPDF.setFontSize(8);

        documentPDF.text(
            ligne[1],
            xDroite,
            y,
            { align: "right" }
        );

    });

    /* --------------------------------------------------------
       LIGNE DE SÉPARATION
    -------------------------------------------------------- */

    documentPDF.setDrawColor(160);
    documentPDF.setLineWidth(0.3);

    documentPDF.line(
        margeGauche,
        36,
        xDroite,
        36
    );

    return 44;

}


/* ============================================================
   AJOUT DU BLOC DE SIGNATURE
============================================================ */

function ajouterSignaturePDF(
    documentPDF,
    lettre,
    donnees,
    x,
    y
) {

    const largeurLigne = 65;
    const hauteurImage = 15;

    if (y + 35 > 270) {

        documentPDF.addPage();
        y = 25;
    }

    /* --------------------------------------------------------
       SIGNATURE IMPORTÉE OU DESSINÉE
    -------------------------------------------------------- */

    if (donnees.signatureData) {

        documentPDF.addImage(
            donnees.signatureData,
            "PNG",
            x,
            y - hauteurImage,
            50,
            hauteurImage - 2
        );
    }

    /* --------------------------------------------------------
       LIGNE DE SIGNATURE
    -------------------------------------------------------- */

    documentPDF.setDrawColor(0, 0, 0);
    documentPDF.setLineWidth(0.3);

    documentPDF.line(
        x,
        y,
        x + largeurLigne,
        y
    );

    y += 6;

    /* --------------------------------------------------------
       NOM
    -------------------------------------------------------- */

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(11);

    documentPDF.text(
        lettre.signature,
        x,
        y
    );

    y += 5;

    /* --------------------------------------------------------
       ADRESSE
    -------------------------------------------------------- */

    if (donnees.adresse) {

        documentPDF.setFontSize(10);

        documentPDF.text(
            donnees.adresse,
            x,
            y
        );

        y += 5;
    }

    /* --------------------------------------------------------
       VILLE ET CODE POSTAL
    -------------------------------------------------------- */

    if (donnees.ville || donnees.codePostal) {

        documentPDF.setFontSize(10);

        documentPDF.text(
            [donnees.ville, donnees.codePostal]
                .filter(Boolean)
                .join(", "),
            x,
            y
        );

        y += 5;
    }

    /* --------------------------------------------------------
       MATRICULE
    -------------------------------------------------------- */

    if (donnees.matricule) {

        documentPDF.setFontSize(10);

        documentPDF.text(
            `Matricule : ${donnees.matricule}`,
            x,
            y
        );

        y += 5;
    }

    return y;
}


/* ============================================================
   CRÉATION D'UN PDF
============================================================ */

function creerPDFLettre(lettre, donnees) {

    if (!window.jspdf || !window.jspdf.jsPDF) {
        throw new Error(
            "La bibliothèque jsPDF n'a pas été chargée."
        );
    }

    const documentPDF = new window.jspdf.jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "letter"
    });

    const margeGauche = 25;
    const margeDroite = 25;

    const largeurTexte =
        215.9 - margeGauche - margeDroite;

    configurerPolicePDF(documentPDF);

    /* --------------------------------------------------------
       EN-TÊTE
    -------------------------------------------------------- */

    let y = ajouterEntetePDF(documentPDF);

    /* --------------------------------------------------------
       LIEU ET DATE
    -------------------------------------------------------- */

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(11);

    documentPDF.text(
        lettre.lieuEtDate,
        215.9 - margeDroite,
        y,
        { align: "right" }
    );

    y += 12;

    /* --------------------------------------------------------
       DESTINATAIRE
    -------------------------------------------------------- */

    lettre.destinataire.forEach(ligne => {

        documentPDF.setFontSize(11);

        documentPDF.text(
            ligne,
            margeGauche,
            y
        );

        y += 4;
    });

    y += 13;

    /* --------------------------------------------------------
       OBJET
    -------------------------------------------------------- */

    documentPDF.setFont("helvetica", "bold");

    y = ajouterBlocTexte(
        documentPDF,
        lettre.objet,
        margeGauche,
        y,
        largeurTexte,
        10.5,
        5
    );

    y += 5;

    /* --------------------------------------------------------
       SALUTATION
    -------------------------------------------------------- */

    documentPDF.setFont("helvetica", "normal");

    documentPDF.text(
        lettre.salutation,
        margeGauche,
        y
    );

    y += 7;

    /* --------------------------------------------------------
       PARAGRAPHES
    -------------------------------------------------------- */

    lettre.paragraphes.forEach(paragraphe => {

        y = ajouterBlocTexte(
            documentPDF,
            paragraphe,
            margeGauche,
            y,
            largeurTexte,
            10.5,
            5
        );

        y += 4;
    });

    /* --------------------------------------------------------
       FORMULE DE POLITESSE
    -------------------------------------------------------- */

    y = ajouterBlocTexte(
        documentPDF,
        lettre.formulePolitesse,
        margeGauche,
        y,
        largeurTexte,
        10.5,
        5
    );

    y += 15;

    /* --------------------------------------------------------
       SIGNATURE, NOM ET COORDONNÉES
    -------------------------------------------------------- */

    y = ajouterSignaturePDF(
        documentPDF,
        lettre,
        donnees,
        margeGauche,
        y
    );

    y += 5;

    /* --------------------------------------------------------
       COPIE CONFORME
    -------------------------------------------------------- */

    if (lettre.copieConforme) {

        documentPDF.setFont("helvetica", "normal");
        documentPDF.setFontSize(9);

	const hauteurPage = 279.4;
	const positionCopie = hauteurPage - 12;

        documentPDF.text(
            `c.c. ${lettre.copieConforme}`,
            margeGauche,
            positionCopie
        );
    }

    /* --------------------------------------------------------
       NOM DU FICHIER
    -------------------------------------------------------- */

    documentPDF.save(
        `Lettre_${lettre.numero}.pdf`
    );
}


/* ============================================================
   GÉNÉRATION DES PDF APPLICABLES
============================================================ */

async function genererPDFsApplicables(numeros, donnees) {

    const lettres = preparerLettresApplicables(
        numeros,
        donnees
    );

    lettres.forEach(lettre => {
        creerPDFLettre(lettre, donnees);
    });
}


/* ============================================================
   FONCTION ACCESSIBLE DEPUIS SCRIPT.JS
============================================================ */

window.genererPDFsApplicables = genererPDFsApplicables;
