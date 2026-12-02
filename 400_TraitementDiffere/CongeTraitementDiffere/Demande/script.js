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

    coordonnees: document.getElementById("etapeCoordonnees"),
    contrat: document.getElementById("etapeContrat"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

let etapesActives = ["coordonnees"];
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

function obtenirLettresApplicables() {

	return ["401"];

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


    	// DURÉE DU CONGÉ

	const dureeConge = document.querySelector(
	    'input[name="dureeConge"]:checked'
	)?.value || "";


	// DONNÉES DE L'ÉTALEMENT

	let choixEtalement = "";
	let pourcentageTraitement = "";
	let nombreAnneesEtalement = "";

	let anneeCongeDebut = "";
	let anneeCongeFin = "";

	let momentConge = "";

	
	// RÉCUPÉRATION DES CHOIX

	let moment = "";

	if (dureeConge === "demi-annee") {

	    choixEtalement = document.querySelector(
		'input[name="etalementDemiAnnee"]:checked'
	    )?.value || "";

	    moment = document.querySelector(
		'input[name="momentCongeDemiAnnee"]:checked'
	    )?.value || "";

	    anneeCongeDebut = obtenirValeur("anneeCongeDebutDemi");
	    anneeCongeFin = obtenirValeur("anneeCongeFinDemi");

	}

	if (dureeConge === "annee-complete") {

	    choixEtalement = document.querySelector(
		'input[name="etalementAnneeComplete"]:checked'
	    )?.value || "";

	    anneeCongeDebut = obtenirValeur("anneeCongeDebutComplete");
	    anneeCongeFin = obtenirValeur("anneeCongeFinComplete");

	}

	// OPTIONS D'ÉTALEMENT : DEMI-ANNÉE

	const optionsDemiAnnee = {

	    "75": {
		pourcentage: "75 %",
		annees: "2 ans"
	    },

	    "8334": {
		pourcentage: "83,34 %",
		annees: "3 ans"
	    },

	    "875": {
		pourcentage: "87,5 %",
		annees: "4 ans"
	    },

	    "90": {
		pourcentage: "90 %",
		annees: "5 ans"
	    }

	};


	// OPTIONS D'ÉTALEMENT : ANNÉE COMPLÈTE

	const optionsAnneeComplete = {

	    "6666": {
		pourcentage: "66,66 %",
		annees: "3 ans"
	    },

	    "75Annee": {
		pourcentage: "75 %",
		annees: "4 ans"
	    },

	    "80": {
		pourcentage: "80 %",
		annees: "5 ans"
	    }

	};


	// DÉTERMINATION DU POURCENTAGE ET DE LA DURÉE

	if (dureeConge === "demi-annee") {

	    pourcentageTraitement =
		optionsDemiAnnee[choixEtalement]?.pourcentage || "";

	    nombreAnneesEtalement = 
		optionsDemiAnnee[choixEtalement]?.annees || "";

	}


	if (dureeConge === "annee-complete") {

	    pourcentageTraitement =
		optionsAnneeComplete[choixEtalement]?.pourcentage || "";

	    nombreAnneesEtalement = 
		optionsAnneeComplete[choixEtalement]?.annees || "";

	}


	// PÉRIODE DU CONGÉ

	if (moment === "premiers") {

	    momentConge =
		`les 100 premiers jours de l'année scolaire 20${anneeCongeDebut}-20${anneeCongeFin}`;

	}

	if (moment === "derniers") {

	    momentConge = 
		`les 100 derniers jours de l'année scolaire 20${anneeCongeDebut}-20${anneeCongeFin}`;

	}

	if (dureeConge === "annee-complete") {

	    momentConge =
		`au cours de l'année scolaire 20${anneeCongeDebut}-20${anneeCongeFin}`;

	}


	// FONCTION POUR LES CASES À COCHER

	function caseCochee(condition) {

	    return condition
		? "[X]" 
		: "[ ]"

	}


	// CASES DE LA DEMI-ANNÉE

	const caseDemiAnnee =
	    caseCochee(dureeConge === "demi-annee");

	const caseDemi75 =
	    caseCochee(dureeConge === "demi-annee" && choixEtalement === "75");

	const caseDemi8334 =
	    caseCochee(dureeConge === "demi-annee" && choixEtalement === "8334");

	const caseDemi875 =
	    caseCochee(dureeConge === "demi-annee" && choixEtalement === "875");

	const caseDemi90 =
	    caseCochee(dureeConge === "demi-annee" && choixEtalement === "90");

	const casePremiersJours =
	    caseCochee(dureeConge === "demi-annee" && moment === "premiers");

	const caseDerniersJours =
	    caseCochee(dureeConge === "demi-annee" && moment === "derniers");


	// CASES DE L'ANNÉE COMPLÈTE

	const caseAnneeComplete =
	    caseCochee(dureeConge === "annee-complete");

	const caseAnnee6666 =
	    caseCochee(dureeConge === "annee-complete" && choixEtalement === "6666");

	const caseAnnee75 =
	    caseCochee(dureeConge === "annee-complete" && choixEtalement === "75Annee");

	const caseAnnee80 =
	    caseCochee(dureeConge === "annee-complete" && choixEtalement === "80");

	const caseAnneeCompletePeriode =
	    caseCochee(dureeConge === "annee-complete");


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


	    // CONTRAT

	    anneeDebutContrat: obtenirValeur("anneeDebutContrat"),

	    dateDebutConge: `1er juillet ${obtenirValeur("anneeDebutContrat")}`,

	    dureeConge: dureeConge,

	    dureeCongeTexte:
	    	dureeConge === "demi-annee"
		    ? "Une demi-année"
		    : dureeConge === "annee-complete"
		    	? "Une année complète"
		    	: "",


	    // ÉTALEMENT DU TRAITEMENT

	    pourcentageTraitement: pourcentageTraitement,

	    nombreAnneesEtalement: nombreAnneesEtalement,


	    // ANNÉE DU CONGÉ

	    anneeCongeDebut: anneeCongeDebut,
	    anneeCongeFin: anneeCongeFin,

	    anneeConge: `20${anneeCongeDebut}-20${anneeCongeFin}`,

	    momentConge: momentConge,


	    // CASES À COCHER: DEMI-ANNÉE

	    caseDemiAnnee: caseDemiAnnee,
	    caseDemi75: caseDemi75,
	    caseDemi8334: caseDemi8334,
	    caseDemi875: caseDemi875,
	    caseDemi90: caseDemi90,
	    casePremiersJours: casePremiersJours,
	    caseDerniersJours: caseDerniersJours,


	    // CASES À COCHER: ANNÉE COMPLÈTE

	    caseAnneeComplete: caseAnneeComplete,
	    caseAnnee6666: caseAnnee6666,
	    caseAnnee75: caseAnnee75,
	    caseAnnee80: caseAnnee80,
	    caseAnneeCompletePeriode: caseAnneeCompletePeriode,	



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

    // COORDONNÉES

    ajouterBlocResume("Vos coordonnées", [

        ["Prénom", obtenirValeur("prenom")],
        ["Nom", obtenirValeur("nom")],
        ["Matricule", obtenirValeur("matricule")],
        ["No civique et rue", obtenirValeur("adresse")],
        ["Ville", obtenirValeur("ville")],
        ["Code postal", obtenirValeur("codePostal")]

    ]);


    // CONTRAT

    const anneeDebutContrat = obtenirValeur("anneeDebutContrat");

    const dureeConge = document.querySelector(
	'input[name="dureeConge"]:checked'
    )?.value || "";


    ajouterBlocResume("Votre contrat", [

	[
	    "Début du contrat",
	    anneeDebutContrat
		? `1er juillet ${anneeDebutContrat}`
		: ""
	],

	[
	    "Durée du congé",
	    dureeConge === "demi-annee"
		? "Une demi-année"	
		: dureeConge === "annee-complete"
		    ? "Une année complète"
		    : ""
	]

    ]);

    // DÉTAILS DU CONGÉ

    let pourcentage = "";
    let nombreAnnees = "";
    let anneeDebut = "";
    let anneeFin = "";
    let momentConge = "";


    if (dureeConge === "demi-annee") {

	const choix = document.querySelector(
	    'input[name="etalementDemiAnnee"]:checked'
	)?.value || "";


	const options = {

	    "75": ["75 %", "2 ans"],
	    "8334": ["83,34 %", "3 ans"],
	    "875": ["87,5 %", "4 ans"],
	    "90": ["90 %", "5 ans"]
	};


	pourcentage = options[choix]?.[0] || "";
	nombreAnnees = options[choix]?.[1] || "";


	anneeDebut = obtenirValeur("anneeCongeDebutDemi");
	anneeFin = obtenirValeur("anneeCongeFinDemi");


	const moment = document.querySelector(
	    'input[name="momentCongeDemiAnnee"]:checked'
	)?.value || "";


	if (moment === "premiers") {
	    momentConge = "Les 100 premiers jours de l'année";
	}

	if (moment === "derniers") {
	    momentConge = "Les 100 derniers jours de l'année";
	}

    }


    if (dureeConge === "annee-complete") {

	const choix = document.querySelector(
	    'input[name="etalementAnneeComplete"]:checked'
	)?.value || "";


	const options = {

	    "6666": ["66,66 %", "3 ans"],
	    "75Annee": ["75 %", "4 ans"],
	    "80": ["80 %", "5 ans"]
	};


	pourcentage = options[choix]?.[0] || "";
	nombreAnnees = options[choix]?.[1] || "";


	anneeDebut = obtenirValeur("anneeCongeDebutComplete");
	anneeFin = obtenirValeur("anneeCongeFinComplete");

    }


    ajouterBlocResume("Modalités du congé", [

	[
	    "Étalement du traitement",
	    pourcentage && nombreAnnees
		? `${pourcentage} sur ${nombreAnnees}`
		: ""
	],

	[
	    "Année scolaire du congé",
	    anneeDebut && anneeFin
		? `20${anneeDebut}-20${anneeFin}`
		: ""
	],

	[
	    "Période du congé",
	    momentConge
	]

    ]);



    // LETTRE À PRÉPARER

    const descriptionsLettres = {

        "401": "Demande de congé à traitement différé"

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
    nomModele.textContent = "Modèle 401";

    const description = document.createElement("span");
    description.textContent = descriptionsLettres["401"];

    const boutonPDF = document.createElement("button");

    boutonPDF.type = "button";
    boutonPDF.className = "bouton-generer-pdf";
    boutonPDF.textContent = "Générer le PDF";

    boutonPDF.addEventListener("click", () => {
        genererLettresPDF("401");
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
	"coordonnees",
	"contrat",
	"details",
	"verification"
    ];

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


    // AFFICHER L'ÉTAPE ACTUELLE

    const nomEtape = etapesActives[etapeActuelle];

    toutesLesEtapes[nomEtape].hidden = false;


    // AFFICHAGE CONDITIONNEL DES DÉTAILS

    if (nomEtape === "details") {

	const dureeConge = document.querySelector(
	    'input[name="dureeConge"]:checked'
	)?.value || "";


	const detailsDemiAnnee = document.getElementById(
	    "detailsDemiAnnee"
	);

	const detailsAnneeComplete = document.getElementById(
	    "detailsAnneeComplete"
	);

	detailsDemiAnnee.hidden = dureeConge !== "demi-annee";

	detailsAnneeComplete.hidden = dureeConge !== "annee-complete";


	mettreAJourAffichageAnnees();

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


    // CONTRAT

    if (nomEtape === "contrat") {

	const annee = document.getElementById("anneeDebutContrat");

	if (!annee.value.trim()) {

	    afficherModaleValidation(
		"Veuillez indiquer l'année de début du contrat.",
		annee
	    );

	    return false;

	}


        if (!/^\d{4}$/.test(annee.value.trim())) {

            afficherModaleValidation(
                "Veuillez inscrire une année valide composée de quatre chiffres.",
                annee
            );

            return false;

        }


	const dureeConge = document.querySelector(
	    'input[name="dureeConge"]:checked'
	);


	if (!dureeConge) {

	    afficherModaleValidation(
		"Veuillez choisir la durée du congé.",
		document.getElementById("dureeDemiAnnee")
	    );

	    return false;

	}

    }


    // DÉTAILS DU CONGÉ

    if (nomEtape === "details") {

        const dureeConge = document.querySelector(
            'input[name="dureeConge"]:checked'
        )?.value || "";


        // CONGÉ D'UNE DEMI-ANNÉE

        if (dureeConge === "demi-annee") {

            const etalement = document.querySelector(
                'input[name="etalementDemiAnnee"]:checked'
            );


            if (!etalement) {

                afficherModaleValidation(
                    "Veuillez choisir la durée de l'étalement du traitement.",
                    document.getElementById("etalement75")
                );

                return false;

            }


            const debut = document.getElementById("anneeCongeDebutDemi");
            const fin = document.getElementById("anneeCongeFinDemi");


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
		afficherModaleValudation(
		    "Le chiffre inscrit pour la deuxième année doit suivre celui inscrit pour la première.",
		    fin
		);

		return false;

	    }


            const moment = document.querySelector(
                'input[name="momentCongeDemiAnnee"]:checked'
            );


            if (!moment) {

                afficherModaleValidation(
                    "Veuillez choisir le moment de votre congé.",
                    document.getElementById("premiers100Jours")
                );

                return false;

            }

        }


        // CONGÉ D'UNE ANNÉE COMPLÈTE

        if (dureeConge === "annee-complete") {

            const etalement = document.querySelector(
                'input[name="etalementAnneeComplete"]:checked'
            );


            if (!etalement) {

                afficherModaleValidation(
                    "Veuillez choisir la durée de l'étalement du traitement.",
                    document.getElementById("etalement6666")
                );

                return false;

            }


            const debut = document.getElementById("anneeCongeDebutComplete");
            const fin = document.getElementById("anneeCongeFinComplete");


            if (!/^\d{2}$/.test(debut.value.trim())) {

                afficherModaleValidation(
                    "Veuillez inscrire les deux derniers chiffres de la première année scolaire.",
                    debut
                );

                return false;

            }


	    if ((Number(debut.value) + 1) % 100 !== Number(fin.value)) {
		afficherModaleValudation(
		    "Le chiffre inscrit pour la deuxième année doit suivre celui inscrit pour la première.",
		    fin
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

Object.values(toutesLesEtapes).forEach(etape => {

    if (etape) {
	etape.hidden = true;
    }

});


etapesActives = [
    "coordonnees",
    "contrat",
    "details",
    "verification"
];

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;


/* ============================================================
   21. AFFICHAGE AUTOMATIQUE DES ANNÉES SCOLAIRES
============================================================ */

function mettreAJourAffichageAnnees() {

	const debutDemi = obtenirValeur("anneeCongeDebutDemi");
	const finDemi = obtenirValeur("anneeCongeFinDemi");


	const affichagePremiers = document.getElementById(
	    "affichageAnneePremiers"
	);

	const affichageDerniers = document.getElementById(
	    "affichageAnneeDerniers"
	);


	if (affichagePremiers) {

	    affichagePremiers.textContent =
		debutDemi && finDemi
		    ? `20${debutDemi}-20${finDemi}`
		    : "l'année scolaire choisie";

	}


	if (affichageDerniers) {

	    affichageDerniers.textContent =
		debutDemi && finDemi
		    ? `20${debutDemi}-20${finDemi}`
		    : "l'année scolaire choisie";

	}

    }


/* ============================================================
   22. ÉCOUTE DES CHANGEMENTS D'ANNÉES
============================================================ */

[
    "anneeCongeDebutDemi",
    "anneeCongeFinDemi"
].forEach(id => {

    const champ = document.getElementById(id);

    if (champ) {

	champ.addEventListener("input", mettreAJourAffichageAnnees);

    }

});


/* ============================================================
   23. AFFICHAGE CONDITIONNEL SELON LA DURÉE DU CONGÉ
============================================================ */

document.querySelectorAll('input[name="dureeConge"]').forEach(champ => {

    champ.addEventListener("change", () => {

	const demiAnnee = document.getElementById("detailsDemiAnnee");
	const anneeComplete = document.getElementById("detailsAnneeComplete");

	demiAnnee.hidden = champ.value !== "demi-annee";

	anneeComplete.hidden = champ.value !== "annee-complete";

    });

});

mettreAJourAffichageAnnees();