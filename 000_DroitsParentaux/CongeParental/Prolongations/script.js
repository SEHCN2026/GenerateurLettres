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

    typeDemande: document.getElementById("etapeTypeDemande"),
    option: document.getElementById("etapeOption"),
    coordonnees: document.getElementById("etapeCoordonnees"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

let etapesActives = ["typeDemande"];
let etapeActuelle = 0;


/* ============================================================
   RÉCUPÉRATION DES RÉPONSES
============================================================ */

function obtenirReponse(nom) {

    const reponse = document.querySelector(
        `input[name="${nom}"]:checked`
    );

    return reponse ? reponse.value : null;

}

function obtenirValeur(id) {

    const champ = document.getElementById(id);

    return champ
	? champ.value.trim()
	: "";

}


function obtenirValeurPourcentage(id) {
    const valeur = obtenirValeur(id)
        .replace("%", "")
        .replace(/\s/g, "")
        .replace(",", ".");

    if (valeur === "") {
        return "";
    }

    const nombre = Number(valeur);

    return Number.isFinite(nombre) ? nombre : "";
}


function formaterPourcentage(id) {
    const champ = document.getElementById(id);
    const valeur = obtenirValeurPourcentage(id);

    if (valeur === "") {
        champ.value = "";
        return;
    }

    champ.value = `${valeur.toLocaleString("fr-CA", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })} %`;
}


/* ============================================================
   ANNÉES SCOLAIRES
============================================================ */

function initialiserAnneeScolaire(id, idDebut, idFin) {

    const anneeComplete = document.getElementById(id);
    const anneeDebut = document.getElementById(idDebut);
    const anneeFin = document.getElementById(idFin);

    function mettreAJourAnnee() {

        const debut = anneeDebut.value.trim();
        const fin = anneeFin.value.trim();

        if (/^\d{2}$/.test(debut) && /^\d{2}$/.test(fin)) {
            anneeComplete.value = `20${debut}-20${fin}`;
        } else {
            anneeComplete.value = "";
        }
    }

    anneeDebut.addEventListener("input", mettreAJourAnnee);
    anneeFin.addEventListener("input", mettreAJourAnnee);

    mettreAJourAnnee();
}


initialiserAnneeScolaire(
    "anneeScolaireOptionE",
    "anneeScolaireOptionEDebut",
    "anneeScolaireOptionEFin"
);

initialiserAnneeScolaire(
    "anneeScolaireSuivante",
    "anneeScolaireSuivanteDebut",
    "anneeScolaireSuivanteFin"
);


document.getElementById("pourcentageOptionE")
    .addEventListener("blur", () => {
	formaterPourcentage("pourcentageOptionE");
    });

document.getElementById("pourcentageAnneesSuivantes")
    .addEventListener("blur", () => {
	formaterPourcentage("pourcentageAnneesSuivantes");
    });


/* ============================================================
   DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirLettresApplicables() {

    const typeDemande = obtenirReponse("typeDemande");
    const optionConge = obtenirReponse("optionConge");


    // CONGÉ PARENTAL

    if (typeDemande === "prolongation") {
	
	const lettresParOption = {
	    B: "011",
	    C: "012",
 	    D: "013",
 	    E: "015"
	};

	const lettre = lettresParOption[optionConge];

	return lettre
	    ? [lettre]
 	    : [];

    }




    // CONGÉ E - ANNÉES SUIVANTES

    if (typeDemande === "anneesSuivantes") {

	return ["015-A"];

    }


    // CHANGEMENT D'OPTION

    if (typeDemande === "changementOption") {

	return ["018"];

    }

    return [];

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


function formaterDateEntreeVigueur() {

    const annee = obtenirValeur("dateEntreeVigueur");

    return annee
	? `1er juillet ${annee}`
	: "";

}

function formaterDateLettre(valeur) {

    const dateFormatee = formaterDateResume(valeur);

    return dateFormatee.replace(/^1(?=\s)/, "1er");

}


/* ============================================================
   LIBELLÉS DES RÉPONSES
============================================================ */

function obtenirLibelleRadio(nom) {

    const reponse = document.querySelector(
 	`input[name="${nom}"]:checked`
    );

    if (!reponse) {
	return "";
    }

    const texte = reponse.closest("label")?.querySelector("span");

    return texte
	? texte.textContent.trim()
	: reponse.value;

}


function obtenirLibelleSelect(id) {

    const champ = document.getElementById(id);

    if (!champ || !champ.value) {
	return "";
    }

    return champ.options[champ.selectedIndex].textContent.trim();

}

function obtenirLibellesCasesCochees(nom) {

    const cases = document.querySelectorAll(
	`input[name="${nom}"]:checked`
    );

    return Array.from(cases).map(coche => {

	const texte = coche.closest("label")?.querySelector("span");

	return texte
	    ? texte.textContent.trim()
	    : coche.value;

    });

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


    const typeDemande = obtenirReponse("typeDemande") || "";
    const optionConge = obtenirReponse("optionConge") || "";



    const periodesOptionB = Array.from(
        document.querySelectorAll('input[name="optionBPeriodes"]:checked')
    ).map(coche => coche.value);

    const periodesOptionBFormatees = [

        {
            valeur: "anneeActuelle",
            libelle: "Pour terminer la présente année scolaire"
        },

        {
            valeur: "anneeSuivante",
            libelle: "Pour toute l'année scolaire suivante"
        },

        {
            valeur: "deuxiemeAnneeSuivante",
            libelle: "Pour toute la deuxième année scolaire suivante"
        }

    ].map(periode => {

        const cochee = periodesOptionB.includes(periode.valeur);

        return `${cochee ? "[X]" : "[ ]"} ${periode.libelle}`;

    }).join("\n\n");



    const donneesLettre = {

    	// TYPE DE DÉMARCHE

	typeDemande: typeDemande,

	optionConge: optionConge,

	// COORDONNEES

	prenom: obtenirValeur("prenom"),

	nom: obtenirValeur("nom"),

	matricule: obtenirValeur("matricule"),

	adresse: obtenirValeur("adresse"),

	ville: obtenirValeur("ville"),

	codePostal: obtenirValeur("codePostal"),


	// DATE DE GÉNÉRATION

	dateGeneration: formaterDateLettre(dateISO),


	// OPTION B - LETTRE 011

	dateDebutOptionB: formaterDateLettre(
	    obtenirValeur("dateDebutOptionB")
	),

	optionBPeriodes: periodesOptionB,

	libellesPeriodesOptionB: obtenirLibellesCasesCochees(
	    "optionBPeriodes"
	),
	periodesOptionBFormatees: periodesOptionBFormatees,


	// OPTION C - LETTRE 012

	dateDebutOptionC: formaterDateLettre(
	    obtenirValeur("dateDebutOptionC")
	),

	dateRetourOptionC: formaterDateLettre(
	    obtenirValeur("dateRetourOptionC")
	),


	// OPTION D - LETTRE 013

	dateDebutOptionD: formaterDateLettre(
	    obtenirValeur("dateDebutOptionD")
	),

	dateFinOptionD: formaterDateLettre(
	    obtenirValeur("dateFinOptionD")
	),


	// OPTION E - LETTRE 015

	dateDebutOptionE: formaterDateLettre(
	    obtenirValeur("dateDebutOptionE")
	),

	dateFinOptionE: formaterDateLettre(
	    obtenirValeur("dateFinOptionE")
	),

 	anneeScolaireOptionE: obtenirValeur("anneeScolaireOptionE"),

 	pourcentageOptionE: obtenirValeurPourcentage("pourcentageOptionE"),


	// ANNÉES SUIVANTES - LETTRE 015-A

	anneeScolaireSuivante: obtenirValeur("anneeScolaireSuivante"),

	pourcentageAnneesSuivantes: obtenirValeurPourcentage(
	    "pourcentageAnneesSuivantes"
	),


	// CHANGEMENT D'OPTION - LETTRE 018

	optionActuelle: obtenirValeur("optionActuelle"),

	nouvelleOption: obtenirValeur("nouvelleOption"),

	dateEntreeVigueur: formaterDateEntreeVigueur(),


        // ASSURANCES COLLECTIVES

        regimesAssurance: {

            continuer: "continuer",

            cesser: "cesser"

        }[obtenirValeur("regimesAssurance")] || "",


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

    const typeDemande = obtenirReponse("typeDemande");
    const optionConge = obtenirReponse("optionConge");

    const lettres = obtenirLettresApplicables();


    // RÉINITIALISER LE RÉSUMÉ

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // SITUATION

    const situation = [

	[
	    "Démarche",
	    obtenirLibelleRadio("typeDemande")
	]
    ];

    if (typeDemande === "prolongation") {
	situation.push([
	    "Option de congé",
	    obtenirLibelleRadio("optionConge")
	]);

    }

    ajouterBlocResume("Votre situation", situation);


    // COORDONNÉES

    ajouterBlocResume("Vos coordonnées", [

	["Prénom", document.getElementById("prenom").value.trim()],
	["Nom", document.getElementById("nom").value.trim()],
	["Matricule", document.getElementById("matricule").value.trim()],
	["No civique et rue", document.getElementById("adresse").value.trim()],
	["Ville", document.getElementById("ville").value.trim()],
	["Code postal", document.getElementById("codePostal").value.trim()]


    ]);


    // DÉTAILS DU CONGÉ

    const details = [];

    if (typeDemande === "prolongation") {

	if (optionConge === "B") {

	    details.push(
		[
		    "Date de début du congé",
	    	    formaterDateVerification(obtenirValeur("dateDebutOptionB"))
		],
		[
		    "Périodes demandées",
	    	    obtenirLibellesCasesCochees("optionBPeriodes")
		]
	    );

	}


	if (optionConge === "C") {

	    details.push(
		[
		    "Date de début du congé",
	    	    formaterDateVerification(obtenirValeur("dateDebutOptionC"))
		],
		[
		    "Date de retour au travail",
	    	    formaterDateVerification(obtenirValeur("dateRetourOptionC"))
		]
	    );

	}


	if (optionConge === "D") {

	    details.push(
		[
		    "Date de début du congé",
	    	    formaterDateVerification(obtenirValeur("dateDebutOptionD"))
		],
		[
		    "Date de fin du congé",
	    	    formaterDateVerification(obtenirValeur("dateFinOptionD"))
		]
	    );

	}


	if (optionConge === "E") {

	    details.push(
		[
		    "Date de début du congé",
	    	    formaterDateVerification(obtenirValeur("dateDebutOptionE"))
		],
		[
		    "Date de fin du congé",
	    	    formaterDateVerification(obtenirValeur("dateFinOptionE"))
		],
		[
		    "Année scolaire",
		    obtenirValeur("anneeScolaireOptionE")
		],
		[
		    "Pourcentage de travail",
		    obtenirValeurPourcentage("pourcentageOptionE") !== ""
			? `${obtenirValeurPourcentage("pourcentageOptionE").toLocaleString("fr-CA", {
			    minimumFractionDigits: 2,
			    maximumFractionDigits: 2
			})} %`
			: ""
		]
	    );

	}

    }


    // ANNÉES SUIVANTES

    if (typeDemande === "anneesSuivantes") {

	details.push(
	    [
		"Année scolaire",
		obtenirValeur("anneeScolaireSuivante")
	    ],
	    [
		"Pourcentage de travail",
		obtenirValeurPourcentage("pourcentageAnneesSuivantes") !== ""
		    ? `${obtenirValeurPourcentage("pourcentageAnneesSuivantes").toLocaleString("fr-CA", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		    })} %`
		    : ""
	    ]
	);

    }


    // CHANGEMENT D'OPTION

    if (typeDemande === "changementOption") {

	details.push(
	    [
		"Option actuelle",
		obtenirLibelleSelect("optionActuelle")
	    ],
	    [
		"Nouvelle option",
		obtenirLibelleSelect("nouvelleOption")
	    ],
	    [
		"Date d'entrée en vigueur",
		formaterDateEntreeVigueur()
	    ]
	);

    }


    // ASSURANCES

    if (typeDemande !== "changementOption") {

	details.push([
	    "Participation aux assurances",
	    obtenirLibelleSelect("regimesAssurance")
	]);

    }


    ajouterBlocResume("Détails de la demande", details);


    // LETTRES APPLICABLES

    const descriptionsLettres = {

        "011": "Demande de prolongation du congé parental – option B",
        "012": "Demande de prolongation du congé parental – option C",
        "013": "Demande de prolongation du congé parental – option D",
        "015": "Demande de prolongation du congé parental – option E",
        "015-A": "Disposition du congé parental pour les années suivantes – option E",
        "018": "Changement d'option du congé parental"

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

    const typeDemande = obtenirReponse("typeDemande");

    etapesActives = ["typeDemande"];


    // DEMANDE DE PROLONGATION

    if (typeDemande === "prolongation") {

        etapesActives.push("option");

    }


    // ÉTAPES COMMUNES

    etapesActives.push(
	"coordonnees",
	"details",
	"verification"
    );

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


    // CHAMPS CONDITIONNELS

    if (nomEtape === "details") {

        mettreAJourChampsDetails();

    }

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
   GESTION DES CHAMPS CONDITIONNELS
============================================================ */

function afficherBloc(id, afficher) {

    const bloc = document.getElementById(id);

    if (bloc) {

        bloc.hidden = !afficher;

    }

}


function definirObligatoire(id, obligatoire) {

    const champ = document.getElementById(id);

    if (champ) {

        champ.required = obligatoire;

    }

}


/* ============================================================
   MISE À JOUR DES DÉTAILS
============================================================ */

function mettreAJourChampsDetails() {

    const typeDemande = obtenirReponse("typeDemande");
    const optionConge = obtenirReponse("optionConge");

    // MASQUER LES BLOCS DE DÉTAILS

    const blocs = [
	"blocOptionB",
	"blocOptionC",
	"blocOptionD",
	"blocOptionE",
	"blocAnneesSuivantes",
	"blocChangementOption",
	"blocAssurances"
    ];

    blocs.forEach(id => afficherBloc(id, false));


    // RÉINITIALISER LES CHAMPS OBLIGATOIRES

    const champs = [
	"dateDebutOptionB",

 	"dateDebutOptionC",
	"dateRetourOptionC",
	
	"dateDebutOptionD",
	"dateFinOptionD",

	"dateDebutOptionE",
	"dateFinOptionE",
	"anneeScolaireOptionEDebut",
	"anneeScolaireOptionEFin",
	"pourcentageOptionE",

	"anneeScolaireSuivanteDebut",
	"anneeScolaireSuivanteFin",
	"pourcentageAnneesSuivantes",

	"optionActuelle",
	"nouvelleOption",
	"dateEntreeVigueur",

	"regimesAssurance"
    ];

    champs.forEach(id => definirObligatoire(id, false));


    // DÉTERMINER LES BLOCS À AFFICHER

    if (typeDemande === "prolongation") {

	if (optionConge === "B") {

	    afficherBloc("blocOptionB", true);

	    definirObligatoire("dateDebutOptionB", true);

	}


	if (optionConge === "C") {

	    afficherBloc("blocOptionC", true);

	    definirObligatoire("dateDebutOptionC", true);
	    definirObligatoire("dateRetourOptionC", true);

	}


    	if (optionConge === "D") {

	    afficherBloc("blocOptionD", true);

	    definirObligatoire("dateDebutOptionD", true);
	    definirObligatoire("dateFinOptionD", true);

	}


	if (optionConge === "E") {

	    afficherBloc("blocOptionE", true);

	    definirObligatoire("dateDebutOptionE", true);
	    definirObligatoire("dateFinOptionE", true);
	    definirObligatoire("anneeScolaireOptionEDebut", true);
	    definirObligatoire("anneeScolaireOptionEFin", true);
	    definirObligatoire("pourcentageOptionE", true);

	}

    }


    // ANNÉES SUIVANTES

    if (typeDemande === "anneesSuivantes") {

	afficherBloc("blocAnneesSuivantes", true);

	definirObligatoire("anneeScolaireSuivanteDebut", true);
	definirObligatoire("anneeScolaireSuivanteFin", true);
	definirObligatoire("pourcentageAnneesSuivantes", true);

    }


    // CHANGEMENT D'OPTION

    if (typeDemande === "changementOption") {

	afficherBloc("blocChangementOption", true);

	definirObligatoire("optionActuelle", true);
	definirObligatoire("nouvelleOption", true);
	definirObligatoire("dateEntreeVigueur", true);

    }


    // ASSURANCES

    const demandeAssurances = (
	typeDemande === "prolongation" ||
	typeDemande === "anneesSuivantes"
    );

    afficherBloc("blocAssurances", demandeAssurances);

    definirObligatoire("regimesAssurance", demandeAssurances);


    if (!demandeAssurances) {
	
	const assurances = document.getElementById("regimesAssurance");

	if (assurances) {
	    assurances.value = "";
	}

    }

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


    // TYPE DE DÉMARCHE

    if (nomEtape === "typeDemande") {

        if (!obtenirReponse("typeDemande")) {

            const champ = document.querySelector(
                'input[name="typeDemande"]'
            );

            afficherModaleValidation(
                "Veuillez sélectionner le type de démarche souhaité.",
                champ
            );

            return false;

        }

    }


    // OPTION DE CONGÉ

    if (nomEtape === "option") {

        if (!obtenirReponse("optionConge")) {

            const champ = document.querySelector(
                'input[name="optionConge"]'
            );

            afficherModaleValidation(
                "Veuillez sélectionner l'option de congé parental souhaité.",
                champ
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

    }


    // DÉTAILS

    if (nomEtape === "details") {

        mettreAJourChampsDetails();


        const champs = document.querySelectorAll(
	    "#etapeDetails input, #etapeDetails select"
	);


        for (const champ of champs) {

            if (
                champ.required &&
                !champ.closest("[hidden]") &&
                !champ.value.trim()
            ) {

                afficherModaleValidation(
                    `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} ».`,
                    champ
                );

                return false;

            }

        }


	// OPTION B : AU MOINS UNE PÉRIODE

	if (
	    obtenirReponse("typeDemande") === "prolongation" &&
	    obtenirReponse("optionConge") === "B"
	) {

	    const periodes = document.querySelectorAll(
		'input[name="optionBPeriodes"]:checked'
	    );

	    if (periodes.length === 0) {

		const champ = document.querySelector(
		    'input[name="optionBPeriodes"]'
		);

		afficherModaleValidation(
		    "Veuillez sélectionner au moins une période pour votre demande.",
		    champ
		);

		return false;

	    }

	}


	// CHANGEMENT D'OPTION - OPTIONS DIFFÉRENTES

	if (obtenirReponse("typeDemande") === "changementOption") {

	    const optionActuelle = obtenirValeur("optionActuelle");
	    const nouvelleOption = obtenirValeur("nouvelleOption");

	    if (
		optionActuelle &&
		nouvelleOption &&
		optionActuelle === nouvelleOption
	    ) {

		const champ = document.getElementById("nouvelleOption");

		afficherModaleValidation(
		    "La nouvelle option doit être différente de l'option actuelle.",
		    champ
		);

		return false;

	    }

	}


	// VÉRIFIER LES POURCENTAGES

	const champsPourcentage = [

	    "pourcentageOptionE",
	    "pourcentageAnneesSuivantes"
	];

	for (const id of champsPourcentage) {

	    const champ = document.getElementById(id);

	    if (
		champ &&
		!champ.closest("[hidden]") &&
		champ.value
	    ) {

		const pourcentage = obtenirValeurPourcentage(id);

		if (
		    !Number.isFinite(pourcentage) ||
		    pourcentage < 1 ||
		    pourcentage > 100
		) {

		    afficherModaleValidation(
			"Le pourcentage de travail doit être compris entre 1 % et 100 %.",
			champ
		    );

		    return false;

		}

	    }

	}


        // VÉRIFIER LA CHRONOLOGIE DES DATES

	const pairesDates = [

	    ["dateDebutOptionC", "dateRetourOptionC",
		"La date de retour au travail doit être postérieure à la date de début."],

	    ["dateDebutOptionD", "dateFinOptionD",
		"La date de fin du congé doit être postérieure à la date de début."],

	    ["dateDebutOptionE", "dateFinOptionE",
		"La date de fin du congé doit être postérieure à la date de début."]

	];

	for (const [idDebut, idFin, message] of pairesDates) {

	    const debut = obtenirValeur(idDebut);
	    const fin = obtenirValeur(idFin);

	    if (debut && fin && fin <= debut) {

		const champ = document.getElementById(idFin);

		afficherModaleValidation(message, champ);

		return false;

	    }

	}

    }

    return true;

}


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


    const nomEtape = etapesActives[etapeActuelle];


    // RECONSTRUIRE LE PARCOURS APRÈS LE TYPE DE DÉMARCHE

    if (nomEtape === "typeDemande") {
	construireParcours();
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
   MISE À JOUR DES CHAMPS CONDITIONNELS
============================================================ */

document.querySelectorAll(
    'input[name="typeDemande"], input[name="optionConge"]'
).forEach(champ => {

    champ.addEventListener("change", () => {

	mettreAJourChampsDetails();

    });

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

Object.values(toutesLesEtapes).forEach(etape => {

    if (etape) {
	etape.hidden = true;
    }

});


etapesActives = ["typeDemande"];

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;