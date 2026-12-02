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
   ÉTAPES DISPONIBLES
============================================================ */

const toutesLesEtapes = {

    coordonnees: document.getElementById("etapeCoordonnees"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

let etapesActives = ["coordonnees"];
let etapeActuelle = 0;


/* ============================================================
   RÉCUPÉRATION DES RÉPONSES
============================================================ */

function obtenirValeur(id) {

    const champ = document.getElementById(id);

    return champ
	? champ.value.trim()
	: "";

}


/* ============================================================
   DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirLettresApplicables() {
    return ["302"];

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


function formaterDateLettre(valeur) {

    const dateFormatee = formaterDateResume(valeur);

    return dateFormatee.replace(/^1(?=\s)/, "1er");

}


/* ============================================================
   LIBELLÉS DES RÉPONSES
============================================================ */

function obtenirLibelleSelect(id) {

    const champ = document.getElementById(id);

    if (!champ || !champ.value) {
	return "";
    }

    return champ.options[champ.selectedIndex].textContent.trim();

}


/* ============================================================
   PRÉPARATION DES DONNÉES POUR LES LETTRES
============================================================ */

function obtenirDonneesLettre() {

    const dateActuelle = new Date();

    const dateISO = [
        dateActuelle.getFullYear(),
        String(dateActuelle.getMonth() + 1).padStart(2, "0"),
        String(dateActuelle.getDate()).padStart(2, "0")
    ].join("-");


    const anneeDebut = obtenirValeur("anneeDebut");
    const anneeFin = obtenirValeur("anneeFin");


    const donneesLettre = {

        // COORDONNÉES

        prenom: obtenirValeur("prenom"),

        nom: obtenirValeur("nom"),

        matricule: obtenirValeur("matricule"),

        adresse: obtenirValeur("adresse"),

        ville: obtenirValeur("ville"),

        codePostal: obtenirValeur("codePostal"),


	// DÉTAILS DE LA DEMANDE

	champActuel: obtenirLibelleSelect("champActuel"),
	nouveauChamp: obtenirLibelleSelect("nouveauChamp"),

	anneeDebut: `20${anneeDebut}`,
	anneeFin: `20${anneeFin}`,
	anneeScolaire: `20${anneeDebut}-20${anneeFin}`,


        // DATE DE GÉNÉRATION

        dateGeneration: formaterDateLettre(dateISO),


        // SIGNATURE

        signatureData: signatureData,

        signatureImportee: signatureImportee

    };


    return donneesLettre;

}


/* ============================================================
   RÉSUMÉ, CHARGEMENT ET PRÉPARATION DES MODÈLES DE LETTRES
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
   MISE À JOUR DE LA VÉRIFICATION
============================================================ */

function mettreAJourVerification() {

    const lettres = obtenirLettresApplicables();


    // RÉINITIALISER LE RÉSUMÉ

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


    // DÉTAILS DE LA DEMANDE

    ajouterBlocResume("Détails de la demande", [

	["Champ dans lequel vous détenez actuellement un contrat", obtenirLibelleSelect("champActuel")],
	["Champ de formation", obtenirLibelleSelect("nouveauChamp")],
	["Année scolaire concernée", `20${obtenirValeur("anneeDebut")}-20${obtenirValeur("anneeFin")}`]
    
    ]);


    // LETTRES APPLICABLES

    const descriptionsLettres = {

        "302": "Demande d'inscription dans un autre champ"

    };


    const blocLettres = document.createElement("div");
    blocLettres.className = "bloc-resume";

    const titreLettres = document.createElement("h3");
    titreLettres.textContent = "Lettres à préparer";

    const introductionLettres = document.createElement("p");
    introductionLettres.className = "introduction-lettres";
    introductionLettres.textContent =
        "En fonction des renseignements inscrits, voici le modèle de lettre correspondant à votre démarche :";

    const listeLettres = document.createElement("ul");
    listeLettres.className = "liste-lettres";


    lettres.forEach(lettre => {

        const element = document.createElement("li");
        element.className = "ligne-lettre";

        const informations = document.createElement("div");
        informations.className = "informations-lettre";

        const nomModele = document.createElement("strong");
        nomModele.textContent = `Modèle ${lettre}`;

        const description = document.createElement("span");
        description.textContent = descriptionsLettres[lettre] || "";

        const boutonPDF = document.createElement("button");

        boutonPDF.type = "button";
        boutonPDF.className = "bouton-generer-pdf";
        boutonPDF.textContent = "Générer le PDF";

        boutonPDF.addEventListener("click", () => {
            genererLettresPDF(lettre);
        });

        informations.append(nomModele, description);
        element.append(informations, boutonPDF);

        listeLettres.appendChild(element);

    });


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

	if(!dessinEnCours) {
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
   GÉNÉRATION DU PDF D'UNE LETTRE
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
   CONSTRUCTION DU PARCOURS
============================================================ */

function construireParcours() {

    etapesActives = [
	"coordonnees",
	"details",
	"verification"
    ];

}


/* ============================================================
   AFFICHAGE DE L'ÉTAPE
============================================================ */

function afficherEtape() {

    // MASQUER TOUTES LES ÉTAPES

    Object.values(toutesLesEtapes).forEach(etape => {

	if (etape) {
	    etape.hidden = true;
	}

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


        // Pour les champs Flatpickr, placer le focus
        // sur le champ visible plutôt que sur le champ original.

        if (champ._flatpickr && champ._flatpickr.altInput) {

            champ._flatpickr.altInput.focus();

        }

        else {

            champ.focus();

        }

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
   VALIDATION DES QUESTIONS
============================================================ */

function validerEtape() {

    if (modeDeveloppement) {
        return true;
    }

    const nomEtape = etapesActives[etapeActuelle];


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

            if (!champ.value.trim()) {

		afficherModaleValidation(
		    `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} »`,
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


    // DÉTAILS

    if (nomEtape === "details") {

	const champs = [
	    "champActuel",
	    "nouveauChamp",
	    "anneeDebut",
	    "anneeFin"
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


        // VÉRIFIER QUE LES DEUX CHAMPS SONT DIFFÉRENTS

        if (champActuel.value === nouveauChamp.value) {

            afficherModaleValidation(
                "Le champ actuel et le champ demandé doivent être différents.",
                nouveauChamp
            );

            return false;

        }


        // VÉRIFIER LE FORMAT DES ANNÉES

        const anneeDebut = document.getElementById("anneeDebut");
	const anneeFin = document.getElementById("anneeFin");


	if (
	    !/^\d{2}$/.test(anneeDebut.value) ||
	    !/^\d{2}$/.test(anneeFin.value)
	) {

	    afficherModaleValidation(
		"Veuillez inscrire une année scolaire valide.",
		!/^\d{2}$/.test(anneeDebut.value)
		    ? anneeDebut
		    : anneeFin
	    );

	    return false;

	}

	// VÉRIFIER LA COHÉRENCE DES ANNÉES

	const debut = Number(anneeDebut.value);
	const fin = Number(anneeFin.value);

	if (fin !== debut + 1) {

	    afficherModaleValidation(
		"L'année de fin doit correspondre à l'année suivant l'année de début.",
		anneeFin
	    );

	    return false;

	}

    }


    return true;

}


/* ============================================================
   EMPÊCHER LA SÉLECTION DU MÊME CHAMP
============================================================ */

const champActuel = document.getElementById("champActuel");
const nouveauChamp = document.getElementById("nouveauChamp");


function mettreAJourChampsDisponibles(evenement) {

    // RÉINITIALISER LE CHOIX EN CAS DE DOUBLON

    if (
        champActuel.value &&
        champActuel.value === nouveauChamp.value
    ) {

        if (evenement && evenement.target === champActuel) {
            champActuel.value = "";
        } else {
            nouveauChamp.value = "";
        }

    }


    const valeurChampActuel = champActuel.value;
    const valeurNouveauChamp = nouveauChamp.value;


    // LISTE DU NOUVEAU CHAMP

    Array.from(nouveauChamp.options).forEach(option => {

        option.disabled =
            option.value !== "" &&
            option.value === valeurChampActuel;

    });


    // LISTE DU CHAMP ACTUEL

    Array.from(champActuel.options).forEach(option => {

        option.disabled =
            option.value !== "" &&
            option.value === valeurNouveauChamp;

    });

}


champActuel.addEventListener("change", mettreAJourChampsDisponibles);
nouveauChamp.addEventListener("change", mettreAJourChampsDisponibles);


/* ============================================================
   DÉMARRER LE FORMULAIRE
============================================================ */

boutonCommencer.addEventListener("click", () => {

    sectionPresentation.hidden = true;
    sectionFormulaire.hidden = false;

    construireParcours();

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
   BOUTON PRÉCÉDENT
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
   FORMATER AUTOMATIQUEMENT LE CODE POSTAL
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

mettreAJourChampsDisponibles();

Object.values(toutesLesEtapes).forEach(etape => {

    if (etape) {
	etape.hidden = true;
    }

});


etapesActives = ["coordonnees"];

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;