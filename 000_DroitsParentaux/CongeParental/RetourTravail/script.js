
/* ============================================================
   MODE DÉVELOPPEUR
============================================================ */

const modeDeveloppement = false;


/* ============================================================
   ÉLÉMENTS DU FORMULAIRE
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
   ÉTAPES DU FORMULAIRE
============================================================ */

const toutesLesEtapes = {

    typeRetour: document.getElementById("etapeTypeRetour"),
    coordonnees: document.getElementById("etapeCoordonnees"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

const etapesActives = [
    "typeRetour",
    "coordonnees",
    "details",
    "verification"
];

let etapeActuelle = 0;


/* ============================================================
   ÉLÉMENTS PROPRES AU RETOUR AU TRAVAIL
============================================================ */

function obtenirValeurRadio(nom) {

    const selection = document.querySelector(
        `input[name="${nom}"]:checked`
    );

    return selection ? selection.value : "";

}


function obtenirLibelleRadio(nom) {

    const selection = document.querySelector(
        `input[name="${nom}"]:checked`
    );

    if (!selection) {
        return "";
    }

    return selection.closest("label").querySelector("span").textContent.trim();

}


const blocRetourPrevu = document.getElementById("blocRetourPrevu");
const blocRetourAnticipe = document.getElementById("blocRetourAnticipe");

const blocDatesRetourAnticipe = document.getElementById("blocDatesRetourAnticipe");
const messageRetourImpossible = document.getElementById("messageRetourImpossible");


/* ============================================================
   SIGNATURE
============================================================ */

let signatureData = null;
let signatureImportee = false;


/* ============================================================
   RÉCUPÉRATION DES VALEURS
============================================================ */

function obtenirValeur(id) {

    const champ = document.getElementById(id);

    return champ ? champ.value.trim() : "";

}


/* ============================================================
   FORMATAGE DES DATES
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
   AFFICHAGE CONDITIONNEL DES DÉTAILS
============================================================ */

function mettreAJourTypeRetour() {

    const valeur = obtenirValeurRadio("typeRetour");

    blocRetourPrevu.hidden = valeur !== "prevu";
    blocRetourAnticipe.hidden = valeur !== "anticipe";

    if (valeur !== "anticipe") {

        blocDatesRetourAnticipe.hidden = true;
        messageRetourImpossible.hidden = true;

        boutonContinuer.disabled = false;

    } else {

        mettreAJourOptionConge();

    }

}


function mettreAJourOptionConge() {

    const valeur = obtenirValeurRadio("optionConge");

    const retourPossible = valeur === "c" || valeur === "d";

    blocDatesRetourAnticipe.hidden = !retourPossible;
    messageRetourImpossible.hidden = valeur !== "autre";

    boutonContinuer.disabled = valeur === "autre";

}


/* ============================================================
   PRÉPARATION DES DONNÉES POUR LES LETTRES 019 ET 020
============================================================ */

function obtenirDonneesLettre() {

    const dateActuelle = new Date();

    const dateISO = [
        dateActuelle.getFullYear(),
        String(dateActuelle.getMonth() + 1).padStart(2, "0"),
        String(dateActuelle.getDate()).padStart(2, "0")
    ].join("-");


    const donneesLettre = {

        // COORDONNÉES

        prenom: obtenirValeur("prenom"),

        nom: obtenirValeur("nom"),

        matricule: obtenirValeur("matricule"),

        adresse: obtenirValeur("adresse"),

        ville: obtenirValeur("ville"),

        codePostal: obtenirValeur("codePostal"),


        // DATE DE GÉNÉRATION

        dateGeneration: formaterDateLettre(dateISO),


        // TYPE DE RETOUR

        typeRetour: obtenirValeurRadio("typeRetour"),

        typeRetourLibelle: obtenirLibelleRadio("typeRetour"),


        // RETOUR À LA DATE PRÉVUE

        dateFinConge: formaterDateLettre(
	    obtenirValeur("dateFinConge")
	),

        dateRetourTravail: formaterDateLettre(
	    obtenirValeur("dateRetourTravail")
	),


        // RETOUR ANTICIPÉ

        optionConge: obtenirValeurRadio("optionConge"),

        optionCongeLibelle: obtenirLibelleRadio("optionConge"),

        dateFinCongePrevue: formaterDateLettre(
	    obtenirValeur("dateFinCongePrevue")
	),

        dateRetourReel: formaterDateLettre(
	    obtenirValeur("dateRetourReel")
	),

        dateRetourInitialementPrevu: formaterDateLettre(
	    obtenirValeur("dateRetourInitialementPrevu")
	),


        // DÉLAI D'AVIS

        delaiAvis: calculerDelaiAvis()?.joursRequis ?? "",


        // SIGNATURE

        signatureData: signatureData,

        signatureImportee: signatureImportee

    };


    return donneesLettre;

}


/* ============================================================
   CONSTRUCTION DU RÉSUMÉ
============================================================ */

function ajouterBlocResume(titre, donnees) {

    const bloc = document.createElement("div");
    bloc.className = "bloc-resume";

    const titreBloc = document.createElement("h3");
    titreBloc.textContent = titre;

    const liste = document.createElement("dl");

    donnees.forEach(([libelle, valeur]) => {

        if (!valeur) {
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
   CALCUL DU DÉLAI D'AVIS
============================================================ */

function calculerDelaiAvis() {

    if (obtenirValeurRadio("typeRetour") !== "anticipe") {
        return null;
    }

    const option = obtenirValeurRadio("optionConge");

    if (option !== "c" && option !== "d") {
        return null;
    }

    const dateRetour = obtenirValeur("dateRetourReel");

    if (!dateRetour) {
        return null;
    }

    const dateActuelle = new Date();

    const aujourdHui = Date.UTC(
        dateActuelle.getFullYear(),
        dateActuelle.getMonth(),
        dateActuelle.getDate()
    );

    const [annee, mois, jour] = dateRetour.split("-").map(Number);

    const dateRetourUTC = Date.UTC(
        annee,
        mois - 1,
        jour
    );

    const joursDisponibles = Math.round(
        (dateRetourUTC - aujourdHui) / 86400000
    );

    const joursRequis = option === "c" ? 21 : 30;

    return {

        joursDisponibles: joursDisponibles,

        joursRequis: joursRequis,

        delaiRespecte: joursDisponibles >= joursRequis

    };

}


/* ============================================================
   CONSTRUCTION D'UNE LETTRE APPLICABLE
============================================================ */

function ajouterLettre(numero, description) {

    const element = document.createElement("li");
    element.className = "ligne-lettre";

    const informations = document.createElement("div");
    informations.className = "informations-lettre";

    const nomModele = document.createElement("strong");
    nomModele.textContent = `Modèle ${numero}`;

    const descriptionModele = document.createElement("span");
    descriptionModele.textContent = description;

    const boutonPDF = document.createElement("button");

    boutonPDF.type = "button";
    boutonPDF.className = "bouton-generer-pdf";
    boutonPDF.textContent = "Générer le PDF";

    boutonPDF.addEventListener("click", () => {
        genererLettresPDF(numero);
    });

    informations.append(nomModele, descriptionModele);
    element.append(informations, boutonPDF);

    return element;

}


/* ============================================================
   MISE À JOUR DE LA VÉRIFICATION
============================================================ */

function mettreAJourVerification() {

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // COORDONNÉES

    ajouterBlocResume("Vos coordonnées", [

        ["Prénom", obtenirValeur("prenom")],

        ["Nom", obtenirValeur("nom")],

        ["Matricule", obtenirValeur("matricule")],

        ["No civique et rue", obtenirValeur("adresse")],

        ["Ville", obtenirValeur("ville")],

        ["Code postal", obtenirValeur("codePostal")]

    ]);


    // DÉTAILS DU RETOUR AU TRAVAIL

    const detailsRetour = [];

    const valeurTypeRetour = obtenirValeurRadio("typeRetour");

    let numeroLettre = null;
    let descriptionLettre = "";


    if (valeurTypeRetour === "prevu") {

        detailsRetour.push(
            ["Type de retour", "Retour à la date prévue"],
            [
                "Date de fin du congé",
                formaterDateVerification(obtenirValeur("dateFinConge"))
            ],
            [
                "Date de retour au travail",
                formaterDateVerification(obtenirValeur("dateRetourTravail"))
            ]
        );

        numeroLettre = "019";

        descriptionLettre =
            "Avis de retour au travail à la date prévue";

    }


    if (valeurTypeRetour === "anticipe") {

        const option = obtenirValeurRadio("optionConge");

        detailsRetour.push(
            ["Type de retour", "Retour anticipé"],
            ["Option du congé", obtenirLibelleRadio("optionConge")]
        );


        if (option === "c" || option === "d") {

            detailsRetour.push(
                [
                    "Date de fin du congé prévue",
                    formaterDateVerification(obtenirValeur("dateFinCongePrevue"))
                ],
                [
                    "Date de retour anticipé",
                    formaterDateVerification(obtenirValeur("dateRetourReel"))
                ],
                [
                    "Date de retour initialement prévue",
                    formaterDateVerification(obtenirValeur("dateRetourInitialementPrevu"))
                ]
            );

            numeroLettre = "020";

            descriptionLettre =
                "Avis de retour anticipé au travail";


            // VÉRIFICATION DU DÉLAI D'AVIS

            const delai = calculerDelaiAvis();

            if (delai) {

                detailsRetour.push(
                    [
                        "Délai d'avis requis",
                        `${delai.joursRequis} jours`
                    ],
                    [
                        "Délai disponible",
                        `${delai.joursDisponibles} jours`
                    ],
                    [
                        "Respect du délai",
                        delai.delaiRespecte
                            ? "Oui"
                            : "Non"
                    ]
                );

            }

        }


        if (option === "autre") {

            detailsRetour.push(
                [
                    "Admissibilité au retour anticipé",
                    "Le retour anticipé n'est pas possible pour cette option de congé."
                ]
            );

        }

    }


    ajouterBlocResume("Détails de votre retour au travail", detailsRetour);


    // LETTRES À PRÉPARER

    const blocLettres = document.createElement("div");
    blocLettres.className = "bloc-resume";

    const titreLettres = document.createElement("h3");
    titreLettres.textContent = "Lettres à préparer";

    const introductionLettres = document.createElement("p");
    introductionLettres.className = "introduction-lettres";


    const listeLettres = document.createElement("ul");
    listeLettres.className = "liste-lettres";


    if (numeroLettre) {

        introductionLettres.textContent =
            "Voici le modèle de lettre correspondant à votre demande.";

        listeLettres.appendChild(
            ajouterLettre(numeroLettre, descriptionLettre)
        );

    } else {

        introductionLettres.textContent =
            "Aucune lettre ne peut être préparée pour cette situation.";

    }


    blocLettres.append(
        titreLettres,
        introductionLettres,
        listeLettres
    );

    lettresApplicables.appendChild(blocLettres);

}


/* ============================================================
   ZONE DE SIGNATURE
============================================================ */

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


/* ============================================================
   INITIALISATION DE LA ZONE DE SIGNATURE
============================================================ */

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

    canvas.dataset.initialisee = "true";

}


/* ============================================================
   EFFACEMENT DE LA SIGNATURE
============================================================ */

function effacerSignature() {

    const canvas = document.getElementById("zoneSignature");

    if (!canvas) {
        return;
    }

    const contexte = canvas.getContext("2d");

    contexte.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    signatureData = null;
    signatureImportee = false;

}


/* ============================================================
   IMPORTATION D'UNE SIGNATURE
============================================================ */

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

            contexte.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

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
   GÉNÉRATION DU PDF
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
   AFFICHAGE DES ÉTAPES
============================================================ */

function afficherEtape() {

    // MASQUER TOUTES LES ÉTAPES

    Object.values(toutesLesEtapes).forEach(etape => {

        etape.hidden = true;

    });


    // AFFICHER L'ÉTAPE ACTUELLE

    const nomEtape = etapesActives[etapeActuelle];

    toutesLesEtapes[nomEtape].hidden = false;


    // CALCULER LA PROGRESSION

    const totalEtapes = etapesActives.length;
    const numeroActuel = etapeActuelle + 1;

    numeroEtape.textContent = `ÉTAPE ${numeroActuel}`;
    compteurEtapes.textContent = `${numeroActuel} sur ${totalEtapes}`;

    const pourcentage = (numeroActuel / totalEtapes) * 100;

    progression.style.width = `${pourcentage}%`;

    barreProgression.setAttribute("aria-valuemax", totalEtapes);
    barreProgression.setAttribute("aria-valuenow", numeroActuel);


    // GÉRER LES BOUTONS

    boutonPrecedent.hidden = etapeActuelle === 0;

    boutonContinuer.hidden = etapeActuelle === totalEtapes - 1;


    // METTRE À JOUR LES DÉTAILS

    if (nomEtape === "details") {

        mettreAJourTypeRetour();

    }


    // METTRE À JOUR LA VÉRIFICATION

    if (nomEtape === "verification") {

        mettreAJourVerification();

        initialiserZoneSignature();

    }


    // FAIRE DÉFILER JUSQU'AU FORMULAIRE

    sectionFormulaire.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}


/* ============================================================
   MODALE DE VALIDATION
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

        if (champ._flatpickr && champ._flatpickr.altInput) {

            champ._flatpickr.altInput.focus();

        } else {

            champ.focus();

        }

    }

}


/* ============================================================
   LIBELLÉ D'UN CHAMP
============================================================ */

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
   VALIDATION DU TYPE DE RETOUR
============================================================ */

function validerTypeRetour() {

    if (!obtenirValeurRadio("typeRetour")) {

        const champ = document.querySelector(
            'input[name="typeRetour"]'
        );

        afficherModaleValidation(
            "Veuillez sélectionner le type de retour au travail.",
            champ
        );

        return false;

    }

    return true;

}


/* ============================================================
   VALIDATION DES COORDONNÉES
============================================================ */

function validerCoordonnees() {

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

        if (!champ.value.trim()) {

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

    return true;

}


/* ============================================================
   VALIDATION DES DÉTAILS
============================================================ */

function validerDetails() {

    // RETOUR À LA DATE PRÉVUE

    if (obtenirValeurRadio("typeRetour") === "prevu") {

        const champs = [
            "dateFinConge",
            "dateRetourTravail"
        ];

        for (const id of champs) {

            const champ = document.getElementById(id);

            if (!champ.value) {

                afficherModaleValidation(
                    `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} ».`,
                    champ
                );

                return false;

            }

        }

    }


    // RETOUR ANTICIPÉ

    if (obtenirValeurRadio("typeRetour") === "anticipe") {

        const option = obtenirValeurRadio("optionConge");

        if (!option) {

            const champ = document.querySelector(
                'input[name="optionConge"]'
            );

            afficherModaleValidation(
                "Veuillez indiquer l'option de votre congé.",
                champ
            );

            return false;

        }


        // OPTIONS C ET D

        if (option === "c" || option === "d") {

            const champs = [
                "dateFinCongePrevue",
                "dateRetourReel",
                "dateRetourInitialementPrevu"
            ];

            for (const id of champs) {

                const champ = document.getElementById(id);

                if (!champ.value) {

                    afficherModaleValidation(
                        `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} ».`,
                        champ
                    );

                    return false;

                }

            }

        }

    }

    return true;

}


/* ============================================================
   VALIDATION DE L'ÉTAPE ACTUELLE
============================================================ */

function validerEtape() {

    if (modeDeveloppement) {
        return true;
    }

    const nomEtape = etapesActives[etapeActuelle];

    if (nomEtape === "typeRetour") {
        return validerTypeRetour();
    }

    if (nomEtape === "coordonnees") {
        return validerCoordonnees();
    }

    if (nomEtape === "details") {
        return validerDetails();
    }

    return true;

}


/* ============================================================
   DÉMARRER LE FORMULAIRE
============================================================ */

boutonCommencer.addEventListener("click", () => {

    sectionPresentation.hidden = true;
    sectionFormulaire.hidden = false;

    etapeActuelle = 0;

    afficherEtape();

});


/* ============================================================
   BOUTON CONTINUER
============================================================ */

boutonContinuer.addEventListener("click", () => {

    if (!validerEtape()) {
        return;
    }

    if (etapeActuelle < etapesActives.length - 1) {
        etapeActuelle++;
    }

    afficherEtape();

});


/* ============================================================
   BOUTON PRÉCÉDENT
============================================================ */

boutonPrecedent.addEventListener("click", () => {

    if (etapeActuelle > 0) {

        etapeActuelle--;

        afficherEtape();

    }

});


/* ============================================================
   CHANGEMENT DU TYPE DE RETOUR
============================================================ */

document.querySelectorAll('input[name="typeRetour"]').forEach(champ => {

    champ.addEventListener("change", () => {

        mettreAJourTypeRetour();

    });

});


/* ============================================================
   CHANGEMENT DE L'OPTION DU CONGÉ
============================================================ */

document.querySelectorAll('input[name="optionConge"]').forEach(champ => {

    champ.addEventListener("change", () => {

        mettreAJourOptionConge();

    });

});


/* ============================================================
   FORMATAGE AUTOMATIQUE DU CODE POSTAL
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
   INITIALISATION
============================================================ */

creerModaleValidation();

creerInterfaceSignature();

Object.values(toutesLesEtapes).forEach(etape => {

    etape.hidden = true;

});

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;

blocRetourPrevu.hidden = true;
blocRetourAnticipe.hidden = true;

blocDatesRetourAnticipe.hidden = true;
messageRetourImpossible.hidden = true;
