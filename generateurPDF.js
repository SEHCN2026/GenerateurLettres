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

    lignes.forEach((ligne, index) => {

        const morceaux = ligne.match(/1er|1|er|\s+|[^\s]+/g) || [];

        let largeurLigne = 0;
        let nombreEspaces = 0;

        morceaux.forEach(morceau => {

            if (/^\s+$/.test(morceau)) {

                largeurLigne += documentPDF.getTextWidth(morceau);
                nombreEspaces++;

            } else if (morceau === "1er") {

                largeurLigne += documentPDF.getTextWidth("1");

                documentPDF.setFontSize(taille * 0.65);
                largeurLigne += documentPDF.getTextWidth("er");
                documentPDF.setFontSize(taille);

            } else {

                largeurLigne += documentPDF.getTextWidth(morceau);

            }

        });

        const derniereLigne = index === lignes.length - 1;

        const espaceSupplementaire = (
            !derniereLigne && nombreEspaces > 0
        )
            ? Math.max(0, (largeur - largeurLigne) / nombreEspaces)
            : 0;

        let positionX = x;
        const positionY = y + (index * interligne);

        morceaux.forEach(morceau => {

            if (/^\s+$/.test(morceau)) {

                const largeurEspace = documentPDF.getTextWidth(morceau);

                positionX += largeurEspace + espaceSupplementaire;

            } else if (morceau === "1er") {

                documentPDF.text(
                    "1",
                    positionX,
                    positionY
                );

                const largeurUn = documentPDF.getTextWidth("1");

                documentPDF.setFontSize(taille * 0.65);

                documentPDF.text(
                    "er",
                    positionX + largeurUn,
                    positionY - 1.2
                );

                const largeurEr = documentPDF.getTextWidth("er");

                documentPDF.setFontSize(taille);

                positionX += largeurUn + largeurEr;

            } else {

                documentPDF.text(
                    morceau,
                    positionX,
                    positionY
                );

                positionX += documentPDF.getTextWidth(morceau);

            }

        });

    });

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
   AFFICHAGE DES CASES DE L'OPTION B
============================================================ */

function ajouterCasesOptionBPDF(
    documentPDF,
    texte,
    x,
    y,
    largeur
) {

    const lignes = texte.split("\n\n");

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(10.5);

    lignes.forEach(ligne => {

        const cochee = ligne.startsWith("[X]");
        const libelle = ligne.substring(3).trim();

        const lignesTexte = documentPDF.splitTextToSize(
            libelle,
            largeur - 8
        );

        /* Vérifier si le contenu dépasse la page */

        const hauteur = Math.max(lignesTexte.length * 5, 5);

        if (y + hauteur > 270) {
            documentPDF.addPage();
            y = 25;
        }

        /* Dessiner la case */

        documentPDF.setDrawColor(0, 0, 0);
        documentPDF.setLineWidth(0.3);

        documentPDF.rect(x, y - 3, 3, 3);

        if (cochee) {

	    documentPDF.setFont("zapfdingbats", "normal");
	    documentPDF.setFontSize(9);

	    documentPDF.text(
		"4",
		x + 0.35,
		y - 0.35
	    );

	    documentPDF.setFont("helvetica", "normal");
	    documentPDF.setFontSize(10.5);

	}



        /* Afficher le libellé */

        documentPDF.text(
            lignesTexte,
            x + 6,
            y
        );

        y += hauteur + 5;

    });

    return y;
}


/* ============================================================
   AFFICHAGE DES OPTIONS DE LA LETTRE 401
============================================================ */

function ajouterOptionsLettre401PDF(
    documentPDF,
    paragraphes,
    x,
    y,
    largeur
) {

    const interligne = 5;
    const largeurTabulation = 5;

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(10.5);

    paragraphes.forEach(paragraphe => {

        if (!paragraphe) {
            y += 3;
            return;
        }

        const lignes = paragraphe.split("\n");

        lignes.forEach(ligne => {

            ligne = ligne.replace(/\r/g, "");

            const tabulations = (ligne.match(/^\t*/) || [""])[0].length;
            const indentation = tabulations * largeurTabulation;

            let texte = ligne.substring(tabulations);

            if (!texte.trim()) {
                y += 2;
                return;
            }

            /* ------------------------------------------------
               REPÉRER UNE CASE, MÊME SI ELLE EST PRÉCÉDÉE
               DE A) OU DE B)
            ------------------------------------------------ */

            const correspondance = texte.match(
                /^(.*?)(\[X\]|\[ \])\s*(.*)$/
            );

            if (correspondance) {

                const prefixe = correspondance[1].replace(/\t/g, "     ");
                const cochee = correspondance[2] === "[X]";
                const libelle = correspondance[3];

		if (prefixe.trim() === "B)") {
		    y += 2;
		}

                documentPDF.setFont("helvetica", "normal");
                documentPDF.setFontSize(10.5);

                /* Position de la case après A) ou B) */

                const largeurPrefixe = documentPDF.getTextWidth(prefixe);

                const xPrefixe = x + indentation;
		const positionCase = xPrefixe + largeurPrefixe + 1.5;

		const estEnteteOption = ["A)", "B)"].includes(prefixe.trim());

                const xCase = estEnteteOption
		    ? positionCase - 2
		    : positionCase;

                const xLibelle = positionCase + 5.5;

                const lignesTexte = documentPDF.splitTextToSize(
                    libelle,
                    largeur - (xLibelle - x) 
                );

                const hauteur = Math.max(
                    lignesTexte.length * interligne,
                    5
                );

                if (y + hauteur > 270) {
                    documentPDF.addPage();
                    y = 25;
                }

                /* Afficher A) ou B), s'il y en a un */

                if (prefixe.trim()) {
                    documentPDF.text(
                        prefixe,
                        xPrefixe,
                        y
                    );
                }

                /* Dessiner la case */

                documentPDF.setDrawColor(0, 0, 0);
                documentPDF.setLineWidth(0.3);

                documentPDF.rect(
                    xCase,
                    y - 3,
                    3,
                    3
                );

                /* Ajouter la coche */

                if (cochee) {

                    documentPDF.setFont("zapfdingbats", "normal");
                    documentPDF.setFontSize(9);

                    documentPDF.text(
                        "4",
                        xCase + 0.35,
                        y - 0.35
                    );

                }

                /* Afficher le libellé */

                documentPDF.setFont("helvetica", "normal");
                documentPDF.setFontSize(10.5);

                documentPDF.text(
                    lignesTexte,
                    xLibelle,
                    y
                );

                y += hauteur + 1;

            } else {

                /* --------------------------------------------
                   LIGNE SANS CASE
                -------------------------------------------- */

                texte = texte.replace(/\t/g, "     ");

                const lignesTexte = documentPDF.splitTextToSize(
                    texte,
                    largeur - indentation
                );

                const hauteur = lignesTexte.length * interligne;

                if (y + hauteur > 270) {
                    documentPDF.addPage();
                    y = 25;
                }

                documentPDF.setFont("helvetica", "normal");
                documentPDF.setFontSize(10.5);

                documentPDF.text(
                    lignesTexte,
                    x + indentation,
                    y
                );

                y += hauteur + 1;

            }

        });

        y += 2;

    });

    return y;
}



/* ============================================================
   AFFICHAGE DES OPTIONS DE LA LETTRE 505
============================================================ */

function ajouterOptionsLettre505PDF(
    documentPDF,
    paragraphe,
    x,
    y,
    largeur
) {

    const interligne = 5;
    const largeurCase = 3;
    const espaceCase = 5.5;

    const lignes = paragraphe.split("\n");

    documentPDF.setFont("helvetica", "normal");
    documentPDF.setFontSize(10.5);

    lignes.forEach(ligne => {

        ligne = ligne.replace(/\r/g, "");

        const correspondance = ligne.match(
            /^\s*(\[X\]|\[ \])\s*(.*)$/
        );

        if (!correspondance) {
            return;
        }

        const cochee = correspondance[1] === "[X]";
        const libelle = correspondance[2];

        const xTexte = x + largeurCase + espaceCase;
        const largeurTexte = largeur - (xTexte - x);

        const lignesTexte = documentPDF.splitTextToSize(
            libelle,
            largeurTexte
        );

        const hauteur = lignesTexte.length * interligne;

        if (y + hauteur > 270) {
            documentPDF.addPage();
            y = 25;
        }

        /* DESSINER LA CASE */

        documentPDF.setDrawColor(0, 0, 0);
        documentPDF.setLineWidth(0.3);

        documentPDF.rect(
            x,
            y - 3,
            largeurCase,
            largeurCase
        );

        if (cochee) {

            documentPDF.setFont("zapfdingbats", "normal");
            documentPDF.setFontSize(9);

            documentPDF.text(
                "4",
                x + 0.35,
                y - 0.35
            );

            documentPDF.setFont("helvetica", "normal");
            documentPDF.setFontSize(10.5);
        }

        /* JUSTIFIER LE LIBELLÉ */

        lignesTexte.forEach((ligneTexte, index) => {

            const derniereLigne = index === lignesTexte.length - 1;

            const morceaux = ligneTexte.match(/\s+|[^\s]+/g) || [];

            let largeurLigne = 0;
            let nombreEspaces = 0;

            morceaux.forEach(morceau => {

                largeurLigne += documentPDF.getTextWidth(morceau);

                if (/^\s+$/.test(morceau)) {
                    nombreEspaces++;
                }

            });

            const espaceSupplementaire = (
                !derniereLigne && nombreEspaces > 0
            )
                ? Math.max(
                    0,
                    (largeurTexte - largeurLigne) / nombreEspaces
                )
                : 0;

            let positionX = xTexte;

            morceaux.forEach(morceau => {

                documentPDF.text(
                    morceau,
                    positionX,
                    y + (index * interligne)
                );

                positionX += documentPDF.getTextWidth(morceau);

                if (/^\s+$/.test(morceau)) {
                    positionX += espaceSupplementaire;
                }

            });

        });

        y += hauteur + 1;

    });

    return y + 2;
}




/* ============================================================
   AFFICHAGE DU TEXTE AVEC EXPOSANT « er »
============================================================ */

function ajouterTexteAvecExposant(
    documentPDF,
    texte,
    x,
    y,
    alignement = "left"
) {

    const correspondance = texte.match(/1er(?=\s|$)/);

    if (!correspondance) {

        documentPDF.text(
            texte,
            x,
            y,
            { align: alignement }
        );

        return;

    }

    const position = correspondance.index;

    const avant = texte.substring(0, position);
    const apres = texte.substring(position + 3);

    const taille = documentPDF.getFontSize();

    const largeurAvant = documentPDF.getTextWidth(avant + "1");

    documentPDF.setFontSize(taille * 0.65);

    const largeurEr = documentPDF.getTextWidth("er");

    documentPDF.setFontSize(taille);

    const largeurApres = documentPDF.getTextWidth(apres);

    const largeurTotale =
        largeurAvant + largeurEr + largeurApres;

    let positionX = x;

    if (alignement === "right") {

        positionX = x - largeurTotale;

    } else if (alignement === "center") {

        positionX = x - (largeurTotale / 2);

    }

    documentPDF.text(
        avant + "1",
        positionX,
        y
    );

    documentPDF.setFontSize(taille * 0.65);

    documentPDF.text(
        "er",
        positionX + largeurAvant,
        y - 1.2
    );

    documentPDF.setFontSize(taille);

    documentPDF.text(
        apres,
        positionX + largeurAvant + largeurEr,
        y
    );

}



/* ============================================================
   CRÉATION D'UN PDF
============================================================ */

function creerPDFLettre(
    lettre, 
    donnees,
    telecharger = true
) {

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

    ajouterTexteAvecExposant(
	documentPDF,
        lettre.lieuEtDate,
        215.9 - margeDroite,
        y,
        "right"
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

    if (String(lettre.numero) === "401") {

	y = ajouterOptionsLettre401PDF(
	    documentPDF,
	    lettre.paragraphes,
	    margeGauche,
	    y,
	    largeurTexte
	);

    } else {

	lettre.paragraphes.forEach((paragraphe, index) => {

	    if (
		String(lettre.numero) === "505" &&
		index === 1
	    ) {
        	y = ajouterOptionsLettre505PDF(
            	documentPDF,
            	paragraphe,
            	margeGauche,
            	y,
            	largeurTexte
            );

	} else if (lettre.listeAnnees && index >= 2 && index <= 6) {

	    	documentPDF.setFont("helvetica", "normal");
	    	documentPDF.setFontSize(10.5);

	    	documentPDF.text("•", margeGauche + 5, y);

	    	ajouterBlocTexte(
		    documentPDF,
		    paragraphe,
		    margeGauche + 11,
		    y,
		    largeurTexte - 11,
		    10.5,
		    5
	    	);

	    	y += (index === 6) ? 9 : 5;

	    } else if (
            	paragraphe.includes("[X]") ||
            	paragraphe.includes("[ ]")
            ) {

            	y = ajouterCasesOptionBPDF(
                    documentPDF,
                    paragraphe,
                    margeGauche,
                    y,
                    largeurTexte
            	);

            } else {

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
            }

    	});

    }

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

    if (telecharger) {

    	documentPDF.save(
            `Lettre_${lettre.numero}.pdf`
        );

    }

    return documentPDF;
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