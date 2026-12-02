
/* ============================================================
   1. MODE DÉVELOPPEUR
============================================================ */

const modeDeveloppement = false;


/* ============================================================
   2. ÉLÉMENTS DU FORMULAIRE
============================================================ */

const boutonCommencer = document.getElementById("boutonCommencer");
const sectionPresentation = document.getElementById("sectionPresentation");
const sectionFormulaire = document.getElementById("sectionFormulaire");

const boutonPrecedent = document.getElementById("boutonPrecedent");
const boutonContinuer = document.getElementById("boutonContinuer");

const numeroEtape = document.getElementById("numeroEtape");
const compteurEtapes = document.getElementById("compteurEtapes");

const progression = document.getElementById("progression");
const barreProgression = document.getElementById("barreProgression");

const resumeDemande = document.getElementById("resumeDemande");
const lettresApplicables = document.getElementById("lettresApplicables");


/* ============================================================
   3. ÉTAPES DISPONIBLES
============================================================ */

const toutesLesEtapes = {

    typeDemande: document.getElementById("etapeTypeDemande"),
    coordonnees: document.getElementById("etapeCoordonnees"),
    verification: document.getElementById("etapeVerification")

};


const sectionsDetails = {

    "501": document.getElementById("etapeDetails501"),
    "503": document.getElementById("etapeDetails503"),
    "505": document.getElementById("etapeDetails505"),
    "506": document.getElementById("etapeDetails506"),
    "507": document.getElementById("etapeDetails507"),
    "508": document.getElementById("etapeDetails508"),
    "509": document.getElementById("etapeDetails509")

};

let etapesActives = [
    "typeDemande",
    "coordonnees",
    "details",
    "verification"
];

let etapeActuelle = 0;


/* ============================================================
   4. RÉCUPÉRATION DES RÉPONSES
============================================================ */

function obtenirValeur(id) {

    const champ = document.getElementById(id);

    return champ
        ? champ.value.trim()
        : "";

}


/* ============================================================
   5. DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirTypeDemande() {

    return document.querySelector(
        'input[name="typeDemande"]:checked'
    )?.value || "";

}

function obtenirLettresApplicables() {

    const typeDemande = obtenirTypeDemande();

    return typeDemande
        ? [typeDemande]
        : [];

}


/* ============================================================
   6. FORMATAGE DES DATES
============================================================ */

function formaterDateResume(valeur) {

    if (!valeur) {
        return "";
    }

    const [annee, mois, jour] = valeur.split("-").map(Number);

    const date = new Date(annee, mois - 1, jour);

    return new Intl.DateTimeFormat("fr-CA", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);

}

function formaterDateVerification(valeur) {

    const dateFormatee = formaterDateResume(valeur);

    return dateFormatee.replace(/^1(?=\s)/, "1er");

}


function formaterDateLettre(valeur) {

    const dateFormatee = formaterDateResume(valeur);

    return dateFormatee.replace(/^1(?=\s)/, "1er");

}


/* ============================================================
   7. PRÉPARATION DES DONNÉES POUR LES LETTRES
============================================================ */

function obtenirDonneesLettre() {

    const dateActuelle = new Date();

    const dateISO = [
        dateActuelle.getFullYear(),
        String(dateActuelle.getMonth() + 1).padStart(2, "0"),
        String(dateActuelle.getDate()).padStart(2, "0")
    ].join("-");


    const typeDemande = obtenirTypeDemande();


    // ANNÉES SCOLAIRES

    function obtenirAnneeScolaire(debut, fin) {

        const anneeDebut = obtenirValeur(debut);
        const anneeFin = obtenirValeur(fin);

        if (!anneeDebut || !anneeFin) {
            return "";
        }

        return `20${anneeDebut}-20${anneeFin}`;

    }


    // DONNÉES PROPRES AU MODÈLE 501

    const annee501 = obtenirAnneeScolaire(
        "anneeDebut501",
        "anneeFin501"
    );

    const regimeAssurance501 = obtenirValeur(
        "regimesAssurance501"
    );


    // DONNÉES PROPRES AU MODÈLE 503

    const annee503 = obtenirAnneeScolaire(
        "anneeDebut503",
        "anneeFin503"
    );

    const repartitionTache503 = obtenirValeur(
        "repartitionTache503"
    );


    // DONNÉES PROPRES AU MODÈLE 505

    const typeConge505 = document.querySelector(
        'input[name="typeConge505"]:checked'
    )?.value || "";

    const afficherAnnee505 =
        typeConge505 === "partielAnneeComplete" ||
        typeConge505 === "completAnneeComplete";

    const afficherDates505 =
        typeConge505 === "partielAnneeComplete" ||
        typeConge505 === "partieAnnee";


    const annee505 = afficherAnnee505
        ? obtenirAnneeScolaire("anneeDebut505", "anneeFin505")
        : "";

    const anneeDebut505 = afficherAnnee505
        ? obtenirValeur("anneeDebut505")
        : "";

    const anneeFin505 = afficherAnnee505
        ? obtenirValeur("anneeFin505")
        : "";


    const dateDebut505 = afficherDates505
        ? obtenirValeur("dateDebut505")
        : "";

    const dateFin505 = afficherDates505
        ? obtenirValeur("dateFin505")
        : "";

    const precisionPartiel505 = typeConge505 === "partielAnneeComplete"
        ? ` (20${anneeDebut505}-20${anneeFin505}, du ${formaterDateLettre(dateDebut505)} au ${formaterDateLettre(dateFin505)})`
        : "";

    const precisionComplet505 = typeConge505 === "completAnneeComplete"
        ? ` (20${anneeDebut505}-20${anneeFin505})`
        : "";

    const precisionPartie505 = typeConge505 === "partieAnnee"
        ? ` (du ${formaterDateLettre(dateDebut505)} au ${formaterDateLettre(dateFin505)})`
        : "";

    const regimeAssurance505 = obtenirValeur(
        "regimesAssurance505"
    );


    // FONCTION POUR LES CASES À COCHER

    function caseCochee(condition) {

        return condition
            ? "[X]"
            : "[ ]";

    }


    // CASES À COCHER DU MODÈLE 505

    const casePartielAnneeComplete =
        caseCochee(typeConge505 === "partielAnneeComplete");

    const caseCompletAnneeComplete =
        caseCochee(typeConge505 === "completAnneeComplete");

    const casePartieAnnee =
        caseCochee(typeConge505 === "partieAnnee");


    // DONNÉES PROPRES AU MODÈLE 506

    const dateDebut506 = obtenirValeur("dateDebut506");
    const dateFin506 = obtenirValeur("dateFin506");

    const regimeAssurance506 = obtenirValeur(
        "regimesAssurance506"
    );


    // DONNÉES PROPRES AU MODÈLE 507

    const dateDebut507 = obtenirValeur("dateDebut507");
    const dateFin507 = obtenirValeur("dateFin507");

    const duree507 = obtenirValeur("duree507");


    // DONNÉES PROPRES AU MODÈLE 508

    const dateDebut508 = obtenirValeur("dateDebut508");
    const dateFin508 = obtenirValeur("dateFin508");

    const motifs508 = obtenirValeur("motifs508");


    // DONNÉES PROPRES AU MODÈLE 509

    const annee509 = obtenirAnneeScolaire(
        "anneeDebut509",
        "anneeFin509"
    );

    const fonction509 = obtenirValeur("fonction509");


    const champFonction509 = document.getElementById("fonction509");

    const fonction509Texte = champFonction509
        ? champFonction509.selectedOptions[0]?.textContent.trim() || ""
        : "";


    const champAssurance501 = document.getElementById("regimesAssurance501");

    const regimeAssurance501Texte = champAssurance501
        ? champAssurance501.selectedOptions[0]?.textContent.trim() || ""
        : "";


    // RETOUR DES DONNÉES

    return {

        // COORDONNÉES

        prenom: obtenirValeur("prenom"),
        nom: obtenirValeur("nom"),
        matricule: obtenirValeur("matricule"),
        adresse: obtenirValeur("adresse"),
        ville: obtenirValeur("ville"),
        codePostal: obtenirValeur("codePostal"),


        // DATE DE GÉNÉRATION

        dateGeneration: formaterDateLettre(dateISO),


        // TYPE DE DEMANDE

        typeDemande: typeDemande,
        numeroModele: typeDemande,


        // MODÈLE 501

        anneeDebut501: obtenirValeur("anneeDebut501"),
        anneeFin501: obtenirValeur("anneeFin501"),
        annee501: annee501,

        regimeAssurance501: regimeAssurance501,
        regimeAssurance501Texte: regimeAssurance501Texte,


        // MODÈLE 503

        anneeDebut503: obtenirValeur("anneeDebut503"),
        anneeFin503: obtenirValeur("anneeFin503"),
        annee503: annee503,

        repartitionTache503: repartitionTache503,


        // MODÈLE 505

        typeConge505: typeConge505,

        anneeDebut505: anneeDebut505,
        anneeFin505: anneeFin505,
        annee505: annee505,

        dateDebut505: dateDebut505,
        dateDebut505Texte: formaterDateLettre(dateDebut505),

        dateFin505: dateFin505,
        dateFin505Texte: formaterDateLettre(dateFin505),

        regimeAssurance505: regimeAssurance505,

        casePartielAnneeComplete: casePartielAnneeComplete,
        caseCompletAnneeComplete: caseCompletAnneeComplete,
        casePartieAnnee: casePartieAnnee,

        precisionPartiel505: precisionPartiel505,
        precisionComplet505: precisionComplet505,
        precisionPartie505: precisionPartie505,


        // MODÈLE 506

        dateDebut506: dateDebut506,
        dateDebut506Texte: formaterDateLettre(dateDebut506),

        dateFin506: dateFin506,
        dateFin506Texte: formaterDateLettre(dateFin506),

        regimeAssurance506: regimeAssurance506,


        // MODÈLE 507

        dateDebut507: dateDebut507,
        dateDebut507Texte: formaterDateLettre(dateDebut507),

        dateFin507: dateFin507,
        dateFin507Texte: formaterDateLettre(dateFin507),

        duree507: duree507,


        // MODÈLE 508

        dateDebut508: dateDebut508,
        dateDebut508Texte: formaterDateLettre(dateDebut508),

        dateFin508: dateFin508,
        dateFin508Texte: formaterDateLettre(dateFin508),

        motifs508: motifs508,


        // MODÈLE 509

        anneeDebut509: obtenirValeur("anneeDebut509"),
        anneeFin509: obtenirValeur("anneeFin509"),
        annee509: annee509,

        fonction509: fonction509,
        fonction509Texte: fonction509Texte,


        // SIGNATURE

        signatureData: signatureData,
        signatureImportee: signatureImportee

    };

}


/* ============================================================
   8. RÉSUMÉ, CHARGEMENT ET PRÉPARATION DES MODÈLES DE LETTRES
============================================================ */

function ajouterBlocResume(titre, donnees) {

    const bloc = document.createElement("div");
    bloc.className = "bloc-resume";

    const titreBloc = document.createElement("h3");
    titreBloc.textContent = titre;

    const liste = document.createElement("dl");

    donnees.forEach(([libelle, valeur]) => {

        if (
            valeur === "" ||
            valeur === null ||
            valeur === undefined ||
            (Array.isArray(valeur) && valeur.length === 0)
        ) {
            return;
        }

        const ligne = document.createElement("div");
        ligne.className = "ligne-resume";

        const etiquette = document.createElement("dt");
        etiquette.textContent = libelle;

        const contenu = document.createElement("dd");

        if (Array.isArray(valeur)) {

            contenu.textContent = valeur.join(", ");

        } else if (/^1er\s/.test(valeur)) {

            contenu.append(
                document.createTextNode("1")
            );

            const exposant = document.createElement("sup");
            exposant.textContent = "er";

            contenu.append(
                exposant,
                document.createTextNode(valeur.substring(3))
            );

        } else {

            contenu.textContent = valeur;

        }

        ligne.append(etiquette, contenu);
        liste.appendChild(ligne);

    });

    bloc.append(titreBloc, liste);
    resumeDemande.appendChild(bloc);

}



/* ============================================================
   9. MISE À JOUR DE LA VÉRIFICATION
============================================================ */

function mettreAJourVerification() {

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();

    const typeDemande = obtenirTypeDemande();

    // COORDONNÉES

    ajouterBlocResume("Vos coordonnées", [

        ["Prénom", obtenirValeur("prenom")],
        ["Nom", obtenirValeur("nom")],
        ["Matricule", obtenirValeur("matricule")],
        ["No civique et rue", obtenirValeur("adresse")],
        ["Ville", obtenirValeur("ville")],
        ["Code postal", obtenirValeur("codePostal")]

    ]);


    // DESCRIPTION DES DEMANDES

    const descriptionDemandes = {

        "501": "Congé sans solde pour une année complète",
        "503": "Congé sans solde partiel (réduction de tâche)",
        "505": "Congé sans solde pour responsabilités parentales",
        "506": "Congé sans solde pour agir comme proche aidant",
        "507": "Congé sans solde pour une partie d'année scolaire",
        "508": "Congé sans solde pour autres motifs",
        "509": "Congé sans solde pour occuper une autre fonction"

    };


    ajouterBlocResume("Votre demande", [

        [
            "Type de demande",
            descriptionDemandes[typeDemande] || ""
        ]

    ]);


    // DÉTAILS DU MODÈLE 501

    if (typeDemande === "501") {

        ajouterBlocResume("Détails du congé", [

            [
                "Année scolaire visée",
                `20${obtenirValeur("anneeDebut501")}-20${obtenirValeur("anneeFin501")}`
            ],

            [
                "Régime d'assurances",
                document.getElementById("regimesAssurance501")
                    ?.selectedOptions[0]?.textContent.trim() || ""
            ]

        ]);

    }


    // DÉTAILS DU MODÈLE 503

    if (typeDemande === "503") {

        ajouterBlocResume("Détails du congé", [

            [
                "Année scolaire visée",
                `20${obtenirValeur("anneeDebut503")}-20${obtenirValeur("anneeFin503")}`
            ],

            [
                "Répartition de tâche désirée",
                obtenirValeur("repartitionTache503")
            ]

        ]);

    }


    // DÉTAILS DU MODÈLE 505

    if (typeDemande === "505") {

        const typeConge = document.querySelector(
            'input[name="typeConge505"]:checked'
        );

        const typeCongeTexte = typeConge
            ? typeConge.parentElement.textContent.trim()
            : "";

        const anneeDebut = obtenirValeur("anneeDebut505");
        const anneeFin = obtenirValeur("anneeFin505");

        const dateDebut = obtenirValeur("dateDebut505");
        const dateFin = obtenirValeur("dateFin505");

        const assurance = document.getElementById("regimesAssurance505");


        ajouterBlocResume("Détails du congé", [

            [
                "Type de congé",
                typeCongeTexte
            ],

            [
                "Année scolaire visée",
                anneeDebut && anneeFin
                    ? `20${anneeDebut}-20${anneeFin}`
                    : ""
            ],

            [
                "Date de début du congé",
                formaterDateVerification(dateDebut)
            ],

            [
                "Date de fin du congé",
                formaterDateVerification(dateFin)
            ],

            [
                "Régimes d'assurance",
                assurance?.selectedOptions[0]?.textContent.trim() || ""
            ]

        ]);

    }



    // DÉTAILS DU MODÈLE 506

    if (typeDemande === "506") {

        ajouterBlocResume("Détails du congé", [

            [
                "Date de début du congé",
                formaterDateVerification(obtenirValeur("dateDebut506"))
            ],

            [
                "Date de fin du congé",
                formaterDateVerification(obtenirValeur("dateFin506"))
            ],

            [
                "Régimes d'assurance",
                document.getElementById("regimesAssurance506")
                    ?.selectedOptions[0]?.textContent.trim() || ""
            ]

        ]);

    }



    // DÉTAILS DU MODÈLE 507

    if (typeDemande === "507") {

        ajouterBlocResume("Détails du congé", [

            [
                "Date de début",
                formaterDateVerification(obtenirValeur("dateDebut507"))
            ],

            [
                "Date de fin",
                formaterDateVerification(obtenirValeur("dateFin507"))
            ],

            [
                "Durée du congé",
                obtenirValeur("duree507")
            ]

        ]);

    }


    // DÉTAILS DU MODÈLE 508

    if (typeDemande === "508") {

        ajouterBlocResume("Détails du congé", [

            [
                "Date de début",
                formaterDateVerification(obtenirValeur("dateDebut508"))
            ],

            [
                "Date de fin",
                formaterDateVerification(obtenirValeur("dateFin508"))
            ],

            [
                "Motifs du congé",
                obtenirValeur("motifs508")
            ]

        ]);

    }


    // DÉTAILS DU MODÈLE 509

    if (typeDemande === "509") {

        const champFonction = document.getElementById("fonction509");

        const fonctionTexte = champFonction
            ?.selectedOptions[0]?.textContent.trim() || "";


        ajouterBlocResume("Détails du congé", [

            [
                "Année scolaire visée",
                `20${obtenirValeur("anneeDebut509")}-20${obtenirValeur("anneeFin509")}`
            ],

            [
                "Fonction",
                fonctionTexte
            ]

        ]);

    }


    // LETTRE À PRÉPARER

    const numero = typeDemande;

    const descriptionsLettres = {

        "501": "Demande de congé sans solde pour une année complète",
        "503": "Demande de congé sans solde partiel (réduction de tâche)",
        "505": "Demande de congé sans solde pour responsabilités parentales",
        "506": "Demande de congé sans solde pour agir comme proche aidant",
        "507": "Demande de congé sans solde pour une partie d'année scolaire",
        "508": "Demande de congé sans solde pour autres motifs",
        "509": "Demande de congé sans solde pour occuper une autre fonction"

    };

    const blocLettres = document.createElement("div");
    blocLettres.className = "bloc-resume";

    const titreLettres = document.createElement("h3");
    titreLettres.textContent = "Lettre à préparer";

    const introductionLettres = document.createElement("p");
    introductionLettres.className = "introduction-lettres";
    introductionLettres.textContent =
        "Voici le modèle de lettre correspondant à votre demande.";

    const listeLettres = document.createElement("ul");
    listeLettres.className = "liste-lettres";

    const element = document.createElement("li");
    element.className = "ligne-lettre";

    const informations = document.createElement("div");
    informations.className = "informations-lettre";

    const nomModele = document.createElement("strong");
    nomModele.textContent = `Modèle ${numero}`;

    const description = document.createElement("span");
    description.textContent = descriptionsLettres[numero];

    const boutonPDF = document.createElement("button");

    boutonPDF.type = "button";
    boutonPDF.className = "bouton-generer-pdf";
    boutonPDF.textContent = "Générer le PDF";

    boutonPDF.addEventListener("click", () => {
        genererLettresPDF(numero);
    });

    informations.append(nomModele, description);
    element.append(informations, boutonPDF);

    listeLettres.appendChild(element);

    blocLettres.append(
        titreLettres,
        introductionLettres,
        listeLettres
    );

    lettresApplicables.appendChild(blocLettres);

}



/* ============================================================
   10. ZONE DE SIGNATURE
============================================================ */

let signatureData = null;
let signatureImportee = false;


function creerInterfaceSignature() {

    if (document.getElementById("blocSignature")) {
        return;
    }

    const bloc = document.createElement("div");

    bloc.id = "blocSignature";
    bloc.className = "bloc-signature";

    bloc.innerHTML = `
        <h3>Votre signature</h3>

        <p>
            Vous pouvez signer directement dans l'espace ci-dessous,
            importer une image de votre signature ou laisser cet espace vide
            pour signer votre document à la main.
        </p>

        <canvas
            id="zoneSignature"
            class="zone-signature"
            aria-label="Espace pour dessiner votre signature"
        ></canvas>

        <div class="actions-signature">

            <button
                type="button"
                class="bouton-signature"
                id="boutonImporterSignature"
            >
                Importer une signature
            </button>

            <button
                type="button"
                class="bouton-signature"
                id="boutonEffacerSignature"
            >
                Effacer la signature
            </button>

        </div>

        <input
            type="file"
            id="fichierSignature"
            accept="image/png,image/jpeg,image/webp"
            hidden
        >

        <p class="note-signature">
            La signature est facultative. Elle sera conservée pendant
            votre visite sur cette page.
        </p>
    `;


    lettresApplicables.before(bloc);

    document.getElementById("boutonImporterSignature")
        .addEventListener("click", () => {

            document.getElementById("fichierSignature").click();

        });

    document.getElementById("boutonEffacerSignature")
        .addEventListener("click", effacerSignature);

    document.getElementById("fichierSignature")
        .addEventListener("change", importerSignature);

}


function initialiserZoneSignature() {

    const canvas = document.getElementById("zoneSignature");

    if (!canvas || canvas.dataset.initialisee === "true") {
        return;
    }


    const contexte = canvas.getContext("2d");

    const ratio = window.devicePixelRatio || 1;

    const dimensions = canvas.getBoundingClientRect();


    canvas.width = dimensions.width * ratio;
    canvas.height = dimensions.height * ratio;

    contexte.setTransform(ratio, 0, 0, ratio, 0, 0);

    contexte.strokeStyle = "#24364b";
    contexte.lineWidth = 2.2;
    contexte.lineCap = "round";
    contexte.lineJoin = "round";


    let dessinEnCours = false;


    function obtenirPosition(evenement) {

        const rectangle = canvas.getBoundingClientRect();

        return {

            x: evenement.clientX - rectangle.left,
            y: evenement.clientY - rectangle.top

        };

    }


    canvas.addEventListener("pointerdown", evenement => {

        evenement.preventDefault();

        if (signatureImportee) {

            contexte.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            signatureData = null;
            signatureImportee = false;

        }

        dessinEnCours = true;

        canvas.setPointerCapture(evenement.pointerId);

        const position = obtenirPosition(evenement);

        contexte.beginPath();
        contexte.moveTo(position.x, position.y);

        contexte.lineTo(position.x + 0.1, position.y + 0.1);
        contexte.stroke();

    });


    canvas.addEventListener("pointermove", evenement => {

        if (!dessinEnCours) {
            return;
        }

        evenement.preventDefault();

        const position = obtenirPosition(evenement);

        contexte.lineTo(position.x, position.y);
        contexte.stroke();

    });


    function terminerDessin() {

        if (!dessinEnCours) {
            return;
        }

        dessinEnCours = false;

        signatureData = canvas.toDataURL("image/png");

    }


    canvas.addEventListener("pointerup", terminerDessin);
    canvas.addEventListener("pointercancel", terminerDessin);

    if (signatureData) {

        const image = new Image();

        image.onload = () => {

            contexte.drawImage(
                image,
                0,
                0,
                dimensions.width,
                dimensions.height
            );

        };

        image.src = signatureData;

    }

    canvas.dataset.initialisee = "true";

}


function effacerSignature() {

    const canvas = document.getElementById("zoneSignature");

    if (!canvas) {
        return;
    }

    const contexte = canvas.getContext("2d");

    contexte.clearRect(0, 0, canvas.width, canvas.height);

    signatureData = null;
    signatureImportee = false;

}


function importerSignature(evenement) {

    const fichier = evenement.target.files[0];

    if (!fichier) {
        return;
    }


    const lecteur = new FileReader();

    lecteur.onload = () => {

        const image = new Image();

        image.onload = () => {

            const canvas = document.getElementById("zoneSignature");

            const contexte = canvas.getContext("2d");

            const largeur = canvas.clientWidth;
            const hauteur = canvas.clientHeight;

            contexte.clearRect(0, 0, canvas.width, canvas.height);


            const facteur = Math.min(
                largeur / image.width,
                hauteur / image.height
            );

            const largeurImage = image.width * facteur;
            const hauteurImage = image.height * facteur;

            const x = (largeur - largeurImage) / 2;
            const y = (hauteur - hauteurImage) / 2;


            contexte.drawImage(
                image,
                x,
                y,
                largeurImage,
                hauteurImage
            );

            signatureData = canvas.toDataURL("image/png");
            signatureImportee = true;

        };

        image.src = lecteur.result;

    };

    lecteur.readAsDataURL(fichier);

    evenement.target.value = "";

}


/* ============================================================
   11. GÉNÉRATION DU PDF D'UNE LETTRE
============================================================ */

async function genererLettresPDF(numero) {

    try {

        const donnees = obtenirDonneesLettre();

        await window.genererPDFsApplicables(
            [numero],
            donnees
        );

    } catch (erreur) {

        console.error("Type d'erreur :", erreur);
        console.error("Message :", erreur.message);
        console.error("Détails :", erreur.stack);

        alert(
            `Une erreur est survenue lors de la génération du modèle ${numero}. Consultez la console pour obtenir plus de détails.`
        );
    }
}


/* ============================================================
   12. CONSTRUCTION DU PARCOURS
============================================================ */

function construireParcours() {

    etapesActives = [
        "typeDemande",
        "coordonnees",
        "details",
        "verification"
    ];

}



/* ============================================================
   AFFICHAGE CONDITIONNEL — MODÈLE 505
============================================================ */

function afficherChamps505(effacerChampsInactifs = false) {

    const typeConge = document.querySelector(
        'input[name="typeConge505"]:checked'
    )?.value || "";

    const periodeAnnee = document.getElementById(
        "periodeAnneeComplete505"
    );

    const periodePartielle = document.getElementById(
        "periodePartielle505"
    );


    const afficherAnnee =
        typeConge === "partielAnneeComplete" ||
        typeConge === "completAnneeComplete";

    const afficherDates =
        typeConge === "partielAnneeComplete" ||
        typeConge === "partieAnnee";


    periodeAnnee.hidden = !afficherAnnee;
    periodePartielle.hidden = !afficherDates;


    if (effacerChampsInactifs) {

        if (!afficherAnnee) {

            document.getElementById("anneeDebut505").value = "";
            document.getElementById("anneeFin505").value = "";

        }

        if (!afficherDates) {

            document.getElementById("dateDebut505").value = "";
            document.getElementById("dateFin505").value = "";

            document.getElementById("dateDebut505")._flatpickr?.clear();
            document.getElementById("dateFin505")._flatpickr?.clear();

        }

    }

}



/* ============================================================
   13. AFFICHAGE DE L'ÉTAPE
============================================================ */

function afficherEtape() {

    // MASQUER TOUTES LES ÉTAPES

    Object.values(toutesLesEtapes).forEach(etape => {

        if (etape) {
            etape.hidden = true;
        }

    });


    // MASQUER TOUTES LES SECTIONS DE DÉTAILS

    Object.values(sectionsDetails).forEach(section => {

        if (section) {
            section.hidden = true;
        }

    });


    // AFFICHER L'ÉTAPE ACTUELLE

    const nomEtape = etapesActives[etapeActuelle];


    // AFFICHAGE CONDITIONNEL DES DÉTAILS

    if (nomEtape === "details") {

        const typeDemande = obtenirTypeDemande();

        if (typeDemande === "505") {
            afficherChamps505();
        }

        const sectionDetails = sectionsDetails[typeDemande];

        if (sectionDetails) {
            sectionDetails.hidden = false;
        }

    } else if (toutesLesEtapes[nomEtape]) {

        toutesLesEtapes[nomEtape].hidden = false;

    }


    // CALCULER LA PROGRESSION

    const totalEtapes = etapesActives.length;
    const numeroActuel = etapeActuelle + 1;

    numeroEtape.textContent = `ÉTAPE ${numeroActuel}`;
    compteurEtapes.textContent = `${numeroActuel} sur ${totalEtapes}`;

    const pourcentage = (numeroActuel / totalEtapes) * 100;

    progression.style.width = `${pourcentage}%`;

    barreProgression.setAttribute("aria-valuemax", totalEtapes);
    barreProgression.setAttribute("aria-valuenow", numeroActuel);


    // BOUTONS DE NAVIGATION

    boutonPrecedent.hidden = etapeActuelle === 0;

    boutonContinuer.hidden = etapeActuelle === totalEtapes - 1;


    // RÉSUMÉ ET SIGNATURE

    if (nomEtape === "verification") {

        mettreAJourVerification();

        initialiserZoneSignature();

    }


    // DÉFILEMENT

    sectionFormulaire.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}


/* ============================================================
   14. MODALE DE VALIDATION
============================================================ */

let champApresModale = null;


function creerModaleValidation() {

    if (document.getElementById("modaleValidation")) {
        return;
    }


    const modale = document.createElement("div");

    modale.id = "modaleValidation";
    modale.className = "modale-validation";
    modale.hidden = true;

    modale.innerHTML = `
        <div
            class="contenu-modale-validation"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titreModaleValidation"
            aria-describedby="messageModaleValidation"
        >
            <h2 id="titreModaleValidation">
                Information manquante
            </h2>

            <p id="messageModaleValidation"></p>

            <div class="actions-modale-validation">
                <button
                    type="button"
                    class="bouton-modale-validation"
                    id="boutonFermerModale"
                >
                    Compris
                </button>
            </div>
        </div>
    `;


    document.body.appendChild(modale);


    document.getElementById("boutonFermerModale")
        .addEventListener("click", fermerModaleValidation);


    modale.addEventListener("click", evenement => {

        if (evenement.target === modale) {
            fermerModaleValidation();
        }

    });


    document.addEventListener("keydown", evenement => {

        if (
            evenement.key === "Escape" &&
            !modale.hidden
        ) {

            fermerModaleValidation();

        }

    });

}


function afficherModaleValidation(message, champ = null) {

    creerModaleValidation();

    champApresModale = champ;


    const modale = document.getElementById("modaleValidation");

    document.getElementById("messageModaleValidation")
        .textContent = message;


    modale.hidden = false;

    document.getElementById("boutonFermerModale").focus();

}


function fermerModaleValidation() {

    const modale = document.getElementById("modaleValidation");

    if (!modale) {
        return;
    }


    modale.hidden = true;


    if (champApresModale) {

        const champ = champApresModale;

        champApresModale = null;

        champ.focus();

    }

}


function obtenirLibelleChamp(champ) {

    if (!champ) {
        return "ce champ";
    }


    const etiquette = document.querySelector(
        `label[for="${champ.id}"]`
    );


    if (etiquette) {
        return etiquette.textContent.trim();
    }


    return champ.name || "ce champ";

}


/* ============================================================
   15. VALIDATION DES QUESTIONS
============================================================ */

function validerEtape() {

    if (modeDeveloppement) {
        return true;
    }


    const nomEtape = etapesActives[etapeActuelle];


    // TYPE DE DEMANDE

    if (nomEtape === "typeDemande") {

        const typeDemande = obtenirTypeDemande();

        if (!typeDemande) {

            afficherModaleValidation(
                "Veuillez choisir le type de congé sans solde.",
                document.querySelector('input[name="typeDemande"]')
            );

            return false;

        }

    }


    // COORDONNÉES

    if (nomEtape === "coordonnees") {

        const champs = [
            "prenom",
            "nom",
            "matricule",
            "adresse",
            "ville",
            "codePostal"
        ];


        for (const id of champs) {

            const champ = document.getElementById(id);

            if (!champ || !champ.value.trim()) {

                afficherModaleValidation(
                    `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} ».`,
                    champ
                );

                return false;

            }

        }


        // VÉRIFIER LE MATRICULE

        const matricule = document.getElementById("matricule");

        if (!/^[0-9]+$/.test(matricule.value.trim())) {

            afficherModaleValidation(
                "Le matricule doit uniquement contenir des chiffres.",
                matricule
            );

            return false;

        }


        // VÉRIFIER LE CODE POSTAL

        const codePostal = document.getElementById("codePostal");

        const formatCodePostal =
            /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

        if (!formatCodePostal.test(codePostal.value.trim())) {

            afficherModaleValidation(
                "Veuillez inscrire un code postal valide.",
                codePostal
            );

            return false;

        }

    }


    // DÉTAILS DU CONGÉ

    if (nomEtape === "details") {

        const typeDemande = obtenirTypeDemande();


        // VALIDATION DES ANNÉES SCOLAIRES

        function validerAnnees(idDebut, idFin) {

            const debut = document.getElementById(idDebut);
            const fin = document.getElementById(idFin);


            if (!/^\d{2}$/.test(debut.value.trim())) {

                afficherModaleValidation(
                    "Veuillez inscrire les deux derniers chiffres de la première année scolaire.",
                    debut
                );

                return false;

            }


            if (!/^\d{2}$/.test(fin.value.trim())) {

                afficherModaleValidation(
                    "Veuillez inscrire les deux derniers chiffres de la deuxième année scolaire.",
                    fin
                );

                return false;

            }


            if ((Number(debut.value) + 1) % 100 !== Number(fin.value)) {

                afficherModaleValidation(
                    "La deuxième année scolaire doit suivre la première.",
                    fin
                );

                return false;

            }


            return true;

        }


        // MODÈLE 501

        if (typeDemande === "501") {

            if (!validerAnnees("anneeDebut501", "anneeFin501")) {
                return false;
            }


            const assurance = document.getElementById(
                "regimesAssurance501"
            );

            if (!assurance.value) {

                afficherModaleValidation(
                    "Veuillez choisir le régime d'assurances.",
                    assurance
                );

                return false;

            }

        }


        // MODÈLE 503

        if (typeDemande === "503") {

            if (!validerAnnees("anneeDebut503", "anneeFin503")) {
                return false;
            }


            const repartition = document.getElementById(
                "repartitionTache503"
            );

            if (!repartition.value.trim()) {

                afficherModaleValidation(
                    "Veuillez préciser la répartition de tâche désirée.",
                    repartition
                );

                return false;

            }

        }


        // MODÈLE 505

        if (typeDemande === "505") {

            const typeConge = document.querySelector(
                'input[name="typeConge505"]:checked'
            );


            // TYPE DE CONGÉ

            if (!typeConge) {

                afficherModaleValidation(
                    "Veuillez choisir le type de congé sans traitement souhaité.",
                    document.querySelector('input[name="typeConge505"]')
                );

                return false;

            }


            // ANNÉE SCOLAIRE

            if (
                typeConge.value === "partielAnneeComplete" ||
                typeConge.value === "completAnneeComplete"
            ) {

                if (!validerAnnees("anneeDebut505", "anneeFin505")) {
                    return false;
                }

            }


            // PARTIE D'ANNÉE

            if (
		typeConge.value === "partieAnnee" ||
		typeConge.value === "partielAnneeComplete"
	    ) {

                const debut = document.getElementById("dateDebut505");
                const fin = document.getElementById("dateFin505");


                if (!debut.value.trim()) {

                    afficherModaleValidation(
                        "Veuillez indiquer la date de début du congé.",
                        debut
                    );

                    return false;

                }


                if (!fin.value.trim()) {

                    afficherModaleValidation(
                        "Veuillez indiquer la date de fin du congé.",
                        fin
                    );

                    return false;

                }


                if (fin.value < debut.value) {

                    afficherModaleValidation(
                        "La date de fin doit être postérieure à la date de début.",
                        fin
                    );

                    return false;

                }

            }


            // RÉGIMES D'ASSURANCE

            const assurance = document.getElementById(
                "regimesAssurance505"
            );

            if (!assurance.value) {

                afficherModaleValidation(
                    "Veuillez choisir ce que vous souhaitez faire concernant vos régimes d'assurance.",
                    assurance
                );

                return false;

            }

        }



        // MODÈLE 506

        if (typeDemande === "506") {

            const debut = document.getElementById("dateDebut506");
            const fin = document.getElementById("dateFin506");

            const assurance = document.getElementById(
                "regimesAssurance506"
            );


            if (!debut.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de début du congé.",
                    debut
                );

                return false;

            }


            if (!fin.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de fin du congé.",
                    fin
                );

                return false;

            }


            if (fin.value < debut.value) {

                afficherModaleValidation(
                    "La date de fin doit être postérieure à la date de début.",
                    fin
                );

                return false;

            }


            if (!assurance.value) {

                afficherModaleValidation(
                    "Veuillez choisir ce que vous souhaitez faire concernant vos régimes d'assurance.",
                    assurance
                );

                return false;

            }

        }



        // MODÈLE 507

        if (typeDemande === "507") {

            const debut = document.getElementById("dateDebut507");
            const fin = document.getElementById("dateFin507");
            const duree = document.getElementById("duree507");


            if (!debut.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de début du congé.",
                    debut
                );

                return false;

            }


            if (!fin.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de fin du congé.",
                    fin
                );

                return false;

            }


            if (fin.value < debut.value) {

                afficherModaleValidation(
                    "La date de fin doit être postérieure à la date de début.",
                    fin
                );

                return false;

            }


            if (!duree.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la durée du congé.",
                    duree
                );

                return false;

            }

        }


        // MODÈLE 508

        if (typeDemande === "508") {

            const debut = document.getElementById("dateDebut508");
            const fin = document.getElementById("dateFin508");
            const motifs = document.getElementById("motifs508");


            if (!debut.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de début du congé.",
                    debut
                );

                return false;

            }


            if (!fin.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer la date de fin du congé.",
                    fin
                );

                return false;

            }


            if (fin.value < debut.value) {

                afficherModaleValidation(
                    "La date de fin doit être postérieure à la date de début.",
                    fin
                );

                return false;

            }


            if (!motifs.value.trim()) {

                afficherModaleValidation(
                    "Veuillez préciser les motifs de votre demande.",
                    motifs
                );

                return false;

            }

        }


        // MODÈLE 509

        if (typeDemande === "509") {

            if (!validerAnnees("anneeDebut509", "anneeFin509")) {
                return false;
            }


            const fonction = document.getElementById("fonction509");

            if (!fonction.value) {

                afficherModaleValidation(
                    "Veuillez choisir la fonction que vous souhaitez occuper.",
                    fonction
                );

                return false;

            }

        }

    }


    return true;

}


/* ============================================================
   16. DÉMARRER LE FORMULAIRE
============================================================ */

boutonCommencer.addEventListener("click", () => {

    sectionPresentation.hidden = true;
    sectionFormulaire.hidden = false;

    construireParcours();

    etapeActuelle = 0;

    afficherEtape();

});


/* ============================================================
   17. BOUTON CONTINUER
============================================================ */

boutonContinuer.addEventListener("click", () => {

    if (!validerEtape()) {
        return;
    }

    // PASSER À L'ÉTAPE SUIVANTE

    if (etapeActuelle < etapesActives.length - 1) {

        etapeActuelle++;

    }

    if (typeof window.sauvegarderProgression === "function") {
        window.sauvegarderProgression();
    }


    afficherEtape();

});


/* ============================================================
   18. BOUTON PRÉCÉDENT
============================================================ */

boutonPrecedent.addEventListener("click", () => {

    if (etapeActuelle > 0) {

        etapeActuelle--;

        if (typeof window.sauvegarderProgression === "function") {
            window.sauvegarderProgression();
        }

        afficherEtape();

    }

});


/* ============================================================
   19. FORMATER AUTOMATIQUEMENT LE CODE POSTAL
============================================================ */

const champCodePostal = document.getElementById("codePostal");

if (champCodePostal) {

    champCodePostal.addEventListener("input", () => {

        let valeur = champCodePostal.value
            .toUpperCase()
            .replace(/\s/g, "");

        valeur = valeur.slice(0, 6);

        if (valeur.length > 3) {

            valeur = valeur.slice(0, 3) + " " + valeur.slice(3);

        }

        champCodePostal.value = valeur;

    });

}


/* ============================================================
   20. INITIALISATION
============================================================ */

creerModaleValidation();

creerInterfaceSignature();


// MASQUER LES ÉTAPES FIXES

Object.values(toutesLesEtapes).forEach(etape => {

    if (etape) {
        etape.hidden = true;
    }

});


// MASQUER LES SECTIONS DE DÉTAILS

Object.values(sectionsDetails).forEach(section => {

    if (section) {
        section.hidden = true;
    }

});


// INITIALISER LE PARCOURS

etapesActives = [
    "typeDemande",
    "coordonnees",
    "details",
    "verification"
];

etapeActuelle = 0;


// BOUTONS DE NAVIGATION

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;

// AFFICHAGE CONDITIONNEL DU MODÈLE 505

document.querySelectorAll(
    'input[name="typeConge505"]'
).forEach(champ => {

    champ.addEventListener("change", () => {
        afficherChamps505(true);
    });

});
