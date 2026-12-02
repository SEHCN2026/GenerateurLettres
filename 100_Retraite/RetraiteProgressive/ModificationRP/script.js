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

    typeReduction: document.getElementById("etapeTypeReduction"),
    coordonnees: document.getElementById("etapeCoordonnees"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

let etapesActives = ["typeReduction"];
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

    const valeur = obtenirValeurPourcentage(id);

    if (valeur === "") {
        return "";
    }

    return `${valeur.toLocaleString("fr-CA", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })} %`;
}


/* ============================================================
   DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirLettresApplicables() {

    const typeModification = obtenirReponse("typeModification");

    if (typeModification === "cyclique") {
	return ["105"];
    }

    if (typeModification === "bloc") {
	return ["106"];
    }

    if (typeModification === "prolongation") {
	return ["107"];
    }

    if (typeModification === "annulation") {
	return ["108"];
    }

    if (typeModification === "groupes") {
	return ["110"];
    }

    if (typeModification === "changementOption") {

	const nouvelleFormule = obtenirReponse("nouvelleFormule");

	const lettresFormules = {
	    cylique: "105",
	    bloc: "106",
	    groupes: "110"
	};

	const lettreFormule = lettresFormules[nouvelleFormule];

	if (lettreFormule) {
	    return ["111", lettreFormule];
 	}

	return ["111"];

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


function formaterDateLettre(valeur) {

    const dateFormatee = formaterDateResume(valeur);

    return dateFormatee.replace(/^1(?=\s)/, "1er");

}



/* ============================================================
   CALCUL DE LA NOUVELLE FIN DE RETRAITE PROGRESSIVE
============================================================ */


function mettreAJourNouvelleFinProlongation() {

    const anneeDebut = Number(
        obtenirValeur("anneeDebutProlongation")
    );

    const anneeFinInitiale = Number(
        obtenirValeur("anneeFinInitialeProlongation")
    );

    const duree = Number(
        obtenirValeur("dureeProlongation")
    );

    const champNouvelleFin = document.getElementById(
        "nouvelleFinProlongation"
    );

    const message = document.getElementById(
        "messageValidationProlongation"
    );

    champNouvelleFin.value = "";
    message.textContent = "";
    message.hidden = true;

    boutonContinuer.disabled = false;


    if (
        !anneeDebut ||
        !anneeFinInitiale ||
        !duree
    ) {
        return;
    }


    if (
        !Number.isInteger(anneeDebut) ||
        !Number.isInteger(anneeFinInitiale) ||
        anneeDebut < 1900 ||
        anneeFinInitiale < 1900
    ) {
        return;
    }


    if (anneeFinInitiale <= anneeDebut) {

        message.textContent =
            "L'année de fin initiale doit être postérieure à l'année de début.";

        message.hidden = false;

        boutonContinuer.disabled = true;

        return;
    }


    const dureeTotale =
        anneeFinInitiale - anneeDebut + duree;

    const nouvelleAnneeFin =
        anneeFinInitiale + duree;

    champNouvelleFin.value =
        `30 juin ${nouvelleAnneeFin}`;


    if (dureeTotale > 7) {

        message.textContent =
            `La durée totale de votre retraite progressive serait de ${dureeTotale} ans. La durée maximale autorisée est de 7 ans.`;

        message.hidden = false;

        boutonContinuer.disabled = true;

    }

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


    const typeModification = obtenirReponse("typeModification") || "";

    const configuration = {

	cyclique: {
	    idAnnee: "anneeModificationCyclique",
	    idPourcentage: "pourcentageModificationCyclique"
	},

	bloc: {
	    idAnnee: "anneeModificationBloc",
	    idPourcentage: "pourcentageModificationBloc"
	},

	groupes: {
	    idAnnee: "anneeModificationGroupes",
	    idPourcentage: "pourcentageModificationGroupes"
	}

    };

    const champs = configuration[typeModification];


    // DONNÉES DE PROLONGATION

    let dateDebutRetraiteProgressive = "";
    let dateFinRetraiteProgressive = "";
    let dureeProlongation = "";
    let dureeFormatee = "";

    if (typeModification === "prolongation") {

        const anneeDebut = obtenirValeur(
            "anneeDebutProlongation"
        );

        const anneeFin = Number(
            obtenirValeur("anneeFinInitialeProlongation")
        );

        dureeProlongation = obtenirValeur(
            "dureeProlongation"
        );

        dureeFormatee = Number(dureeProlongation) === 1
	    ? "1 an"
	    : `${dureeProlongation} ans`;

        dateDebutRetraiteProgressive =
            `1er juillet ${anneeDebut}`;

        dateFinRetraiteProgressive =
            `30 juin ${anneeFin + Number(dureeProlongation)}`;

    }

    let anneeScolaire = "";
    let pourcentage = "";
    let dateFinTravail = "";
    let anneeScolaireAnnulation = "";

    let formuleActuelle = "";
    let nouvelleFormule = "";
    let anneeChangementOption = "";

    if (typeModification === "annulation") {

	const anneeDebut = Number(
	    obtenirValeur("anneeAnnulation")
	);

	if (Number.isInteger(anneeDebut) && anneeDebut > 0) {

	    anneeScolaireAnnulation =
		`${anneeDebut}-${anneeDebut + 1}`;
	}

    }

    if (typeModification === "changementOption") {

	const libellesFormules = {
	    cyclique: "Retraite progressive cyclique",
	    bloc: "Retraite progressive en bloc",
	    groupes: "Réduction du nombre de groupes"
	};

	const valeurFormuleActuelle = obtenirReponse("formuleActuelle");
	const valeurNouvelleFormule = obtenirReponse("nouvelleFormule");

	formuleActuelle = 
	    libellesFormules[valeurFormuleActuelle] || "";

	nouvelleFormule =
	    libellesFormules[valeurNouvelleFormule] || "";

	anneeChangementOption =
	    obtenirValeur("anneeChangementOption");

	}

    if (champs) {

	const anneeDebut = Number(obtenirValeur(champs.idAnnee));

 	if (Number.isInteger(anneeDebut) && anneeDebut > 0) {
	    anneeScolaire = `${anneeDebut}-${anneeDebut + 1}`;

	}

	pourcentage = obtenirValeurPourcentage(champs.idPourcentage);

    }

        if (typeModification === "bloc") {

            dateFinTravail = formaterDateLettre(
                obtenirValeur("dernierJourTravailBloc")
            );

        }

	const donneesAnnee = {
	    
	    anneeScolaire: anneeScolaire,
	    pourcentage: pourcentage
	};

	if (typeModification === "bloc") {
	    donneesAnnee.dateFinTravail = dateFinTravail;

	}


    const donneesLettre = {

        // TYPE DE MODIFICATION

        typeModification: typeModification,

        // COORDONNÉES

        prenom: obtenirValeur("prenom"),

        nom: obtenirValeur("nom"),

        matricule: obtenirValeur("matricule"),

        adresse: obtenirValeur("adresse"),

        ville: obtenirValeur("ville"),

        codePostal: obtenirValeur("codePostal"),


        // DATE DE GÉNÉRATION

        dateGeneration: formaterDateLettre(dateISO),


        // ANNÉES SCOLAIRES ET POURCENTAGES

        annees: [donneesAnnee],
	anneeScolaire: anneeScolaire,
	anneeScolaireDebut: anneeScolaire,
	pourcentage: pourcentage,
	dateFinTravail: dateFinTravail,
	dateDebutRetraiteProgressive: dateDebutRetraiteProgressive,
        dateFinRetraiteProgressive: dateFinRetraiteProgressive,
        dureeProlongation: dureeFormatee,
	anneeScolaireAnnulation: anneeScolaireAnnulation,
	formuleActuelle: formuleActuelle,
	nouvelleFormule: nouvelleFormule,
	anneeChangementOption: anneeChangementOption,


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

    const typeModification = obtenirReponse("typeModification");

    const lettres = obtenirLettresApplicables();


    // RÉINITIALISER LE RÉSUMÉ

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // SITUATION

    ajouterBlocResume("Votre situation", [

        [
            "Type de modification",
            obtenirLibelleRadio("typeModification")
        ]

    ]);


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

    const configuration = {

	cyclique: {
	    idAnnee: "anneeModificationCyclique",
	    idPourcentage: "pourcentageModificationCyclique"
	},

	bloc: {
	    idAnnee: "anneeModificationBloc",
	    idPourcentage: "pourcentageModificationBloc"
	},

	groupes: {
	    idAnnee: "anneeModificationGroupes",
	    idPourcentage: "pourcentageModificationGroupes"
	},

	prolongation: {
	    idAnneeDebut: "anneeDebutProlongation",
	    idAnneeFinInitiale: "anneeFinInitialeProlongation",
	    idDuree: "dureeProlongation"
	}

    };

    const champs = configuration[typeModification];

    const details = [];

    if (champs) {

	const anneeDebut = obtenirValeur(champs.idAnnee);

	const pourcentage = formaterPourcentage(champs.idPourcentage);

	if (anneeDebut) {

	    details.push([
		"Année scolaire visée",
		`${anneeDebut}-${Number(anneeDebut) + 1}`
	    ]);

	}

	if (pourcentage) {
	 
	    details.push([
		"Pourcentage de tâche de travail",
		pourcentage
	    ]);

	}


        if (typeModification === "bloc") {

            details.push([
                "Dernier jour de travail",
                formaterDateVerification(
                    obtenirValeur("dernierJourTravailBloc")
                )
            ]);

        }

    }


    // PROLONGATION DE LA RETRAITE PROGRESSIVE

    if (typeModification === "prolongation") {

        const anneeDebut = obtenirValeur(
            "anneeDebutProlongation"
        );

        const anneeFinInitiale = obtenirValeur(
            "anneeFinInitialeProlongation"
        );

        const duree = obtenirValeur(
            "dureeProlongation"
        );

        const nouvelleFin = obtenirValeur(
            "nouvelleFinProlongation"
        );

        if (anneeDebut) {

            details.push([
                "Année de début de la retraite progressive",
                `1er juillet ${anneeDebut}`
            ]);

        }

        if (anneeFinInitiale) {

            details.push([
                "Année de fin initiale de la retraite progressive",
                `30 juin ${anneeFinInitiale}`
            ]);

        }

        if (duree) {

            details.push([
                "Durée de la prolongation",
                `${duree} ${Number(duree) === 1 ? "an" : "ans"}`
            ]);

        }

        if (nouvelleFin) {

            details.push([
                "Nouvelle date de fin de la retraite progressive",
                nouvelleFin
            ]);

        }

    }


    // CHANGEMENT DE FORMULE

    if (typeModification === "changementOption") {

	const annee = obtenirValeur("anneeChangementOption");

	const formuleActuelle = obtenirReponse("formuleActuelle");
	const nouvelleFormule = obtenirReponse("nouvelleFormule");

	const libellesFormules = {
	    cyclique: "Retraite progressive cyclique",
	    bloc: "Retraite progressive en bloc",
	    groupes: "Réduction du nombre de groupes"
	};

	if (annee) {
	
	    details.push([
		"Année d'entrée en vigueur du changement",
		`1er juillet ${annee}`
	    ]);

	}

	if (formuleActuelle) {

	    details.push([
		"Formule actuelle",
		libellesFormules[formuleActuelle] || formuleActuelle
	    ]);

	}

	if (nouvelleFormule) {

	    details.push([
		"Nouvelle formule souhaitée",
		libellesFormules[nouvelleFormule] || nouvelleFormule
	    ]);

	}

    }


    // ANNULATION DE LA RP

    if (typeModification === "annulation") {

	const anneeDebut = obtenirValeur("anneeAnnulation");

	if (anneeDebut) {

	    details.push([
		"Annulation effective à compter de l'année scolaire",
		`${anneeDebut}-${Number(anneeDebut) + 1}`
	    ]);

	}

    }


    ajouterBlocResume("Détails de la demande", details);


    // LETTRES APPLICABLES

    const descriptionsLettres = {

        "105": "Modification de la retraite progressive cyclique",
        "106": "Modification de la retraite progressive en bloc",
	"107": "Prolongation de la retraite progressive",
	"108": "Annulation de la retraite progressive",
	"110": "Modification de la réduction du nombre de groupes",
	"111": "Changement de formule de retraite progressive"

    };


    const blocLettres = document.createElement("div");
    blocLettres.className = "bloc-resume";

    const titreLettres = document.createElement("h3");
    titreLettres.textContent = "Lettres à préparer";

    if (typeModification === "changementOption") {

	const avisLettres = document.createElement("p");

	avisLettres.className = "avis-lettres";
	avisLettres.textContent =
	    "IMPORTANT : La demande de changement de formule doit petre accompagnée de la lettre correspondant à la nouvelle formule choisie. Veuillez donc préparer et transmettre les deux lettres.";

	blocLettres.append(titreLettres, avisLettres);

    }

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
	"typeReduction",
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

    const typeModification = obtenirReponse("typeModification");

    boutonContinuer.disabled = false;


    // MASQUER LES BLOCS DE DÉTAILS

    const blocs = [
        "blocCyclique",
        "blocEnBloc",
        "blocNombreGroupes",
        "blocProlongation",
	"blocAnnulation",
	"blocChangementOption"
    ];

    blocs.forEach(id => afficherBloc(id, false));


    // RÉINITIALISER LES CHAMPS OBLIGATOIRES

    const champs = [

        "anneeModificationCyclique",
        "pourcentageModificationCyclique",

        "anneeModificationBloc",
        "pourcentageModificationBloc",
        "dernierJourTravailBloc",

        "anneeModificationGroupes",
        "pourcentageModificationGroupes",

        "anneeDebutProlongation",
        "anneeFinInitialeProlongation",
        "dureeProlongation",

	"anneeAnnulation",

	"anneeChangementOption"

    ];


    champs.forEach(id => definirObligatoire(id, false));


    // MODIFICATION CYCLIQUE

    if (typeModification === "cyclique") {

        afficherBloc("blocCyclique", true);

        definirObligatoire("anneeModificationCyclique", true);
        definirObligatoire("pourcentageModificationCyclique", true);

    }


    // MODIFICATION EN BLOC

    if (typeModification === "bloc") {

        afficherBloc("blocEnBloc", true);

        definirObligatoire("anneeModificationBloc", true);
        definirObligatoire("pourcentageModificationBloc", true);
        definirObligatoire("dernierJourTravailBloc", true);

    }


    // MODIFICATION DU NOMBRE DE GROUPES

    if (typeModification === "groupes") {

        afficherBloc("blocNombreGroupes", true);

        definirObligatoire("anneeModificationGroupes", true);
        definirObligatoire("pourcentageModificationGroupes", true);

    }


    // PROLONGATION DE LA RETRAITE PROGRESSIVE

    if (typeModification === "prolongation") {

        afficherBloc("blocProlongation", true);

        definirObligatoire("anneeDebutProlongation", true);
        definirObligatoire("anneeFinInitialeProlongation", true);
        definirObligatoire("dureeProlongation", true);

    }


    // ANNULATION DE LA RETRAITE PROGRESSIVE

    if (typeModification === "annulation") {
	afficherBloc("blocAnnulation", true);
	definirObligatoire("anneeAnnulation", true);
    }


    // CHANGEMENT DE FORMULE

    if (typeModification === "changementOption") {

	afficherBloc("blocChangementOption", true);
	mettreAJourOptionsNouvelleFormule();
	definirObligatoire("anneeChangementOption", true);

    }

}


/* ============================================================
   MISE À JOUR DES FORMULES DISPONIBLES
============================================================ */

function mettreAJourOptionsNouvelleFormule() {

    const formuleActuelle = obtenirReponse("formuleActuelle");

    const options = document.querySelectorAll(
        'input[name="nouvelleFormule"]'
    );

    options.forEach(option => {

        option.disabled = (option.value === formuleActuelle);

        if (option.disabled && option.checked) {
            option.checked = false;
        }

    });

}


document.querySelectorAll('input[name="formuleActuelle"]').forEach(option => {

    option.addEventListener("change", mettreAJourOptionsNouvelleFormule);

});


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


    // TYPE DE MODIFICATION

    if (nomEtape === "typeReduction") {

        const typeModification = obtenirReponse("typeModification");

        if (!typeModification) {

            const champ = document.querySelector(
                'input[name="typeModification"]'
            );

            afficherModaleValidation(
                "Veuillez sélectionner le type de modification souhaité.",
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

        const typeModification = obtenirReponse("typeModification");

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


        // VÉRIFIER L'ANNÉE D'ANNULATION

        if (typeModification === "annulation") {

            const champAnnee = document.getElementById(
                "anneeAnnulation"
            );

            const annee = obtenirValeur("anneeAnnulation");

            if (!/^\d{4}$/.test(annee) || Number(annee) < 2027) {

                afficherModaleValidation(
                    "Veuillez inscrire une année valide à quatre chiffres.",
                    champAnnee
                );

                return false;

            }

        }

        // VÉRIFIER LA DURÉE DE LA PROLONGATION

        if (typeModification === "prolongation") {

            mettreAJourNouvelleFinProlongation();

            const message = document.getElementById(
                "messageValidationProlongation"
            );

            if (!message.hidden) {

                const champDuree = document.getElementById(
                    "dureeProlongation"
                );

                afficherModaleValidation(
                    message.textContent,
                    champDuree
                );

                return false;

            }

        }


        // VÉRIFIER L'ANNÉE SCOLAIRE


        const configuration = {

            cyclique: {
                idAnnee: "anneeModificationCyclique",
                idPourcentage: "pourcentageModificationCyclique"
            },

            bloc: {
                idAnnee: "anneeModificationBloc",
                idPourcentage: "pourcentageModificationBloc"
            },

            groupes: {
                idAnnee: "anneeModificationGroupes",
                idPourcentage: "pourcentageModificationGroupes"
            }

        };


        const champsActifs = configuration[typeModification];

        if (champsActifs) {

            const champAnnee = document.getElementById(champsActifs.idAnnee);

            const annee = obtenirValeur(champsActifs.idAnnee);

            if (!/^\d{4}$/.test(annee) || Number(annee) < 2027) {

                afficherModaleValidation(
                    "Veuillez inscrire une année valide à quatre chiffres.",
                    champAnnee
                );

                return false;

            }


            // VÉRIFIER LE POURCENTAGE

            const champPourcentage = document.getElementById(
                champsActifs.idPourcentage
            );

            const pourcentage = obtenirValeurPourcentage(
                champsActifs.idPourcentage
            );

            if (
                pourcentage === "" ||
                pourcentage < 1 ||
                pourcentage > 100
            ) {

                afficherModaleValidation(
                    "Le pourcentage de travail doit être compris entre 1 % et 100 %.",
                    champPourcentage
                );

                return false;

            }

        }


        // VÉRIFIER LA DATE DE FIN DE TRAVAIL

        if (typeModification === "bloc") {

            const champDate = document.getElementById("dernierJourTravailBloc");

            if (!champDate.value.trim()) {

                afficherModaleValidation(
                    "Veuillez indiquer le dernier jour de travail.",
                    champDate
                );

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
    'input[name="typeModification"]'
).forEach(champ => {

    champ.addEventListener("change", () => {

        mettreAJourChampsDetails();

    });

});


/* ============================================================
   LIMITER LES ANNÉES À QUATRE CHIFFRES
============================================================ */

[
    "anneeModificationCyclique",
    "anneeModificationBloc",
    "anneeModificationGroupes",
    "anneeAnnulation"
].forEach(id => {

    const champ = document.getElementById(id);

    champ.addEventListener("input", () => {

        champ.value = champ.value
            .replace(/\D/g, "")
            .slice(0, 4);

    });

});


/* ============================================================
   FORMATER LES POURCENTAGES
============================================================ */

[
    "pourcentageModificationCyclique",
    "pourcentageModificationBloc",
    "pourcentageModificationGroupes"
].forEach(id => {

    const champ = document.getElementById(id);

    if (!champ) {
        return;
    }

    champ.addEventListener("blur", () => {

        const valeur = obtenirValeurPourcentage(id);

        if (valeur === "") {
            return;
        }

        champ.value = `${valeur.toLocaleString("fr-CA", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })} %`;

    });

});


/* ============================================================
   ÉVÉNEMENTS — PROLONGATION DE LA RETRAITE PROGRESSIVE
============================================================ */

document.getElementById("anneeDebutProlongation")
    .addEventListener("input", mettreAJourNouvelleFinProlongation);

document.getElementById("anneeFinInitialeProlongation")
    .addEventListener("input", mettreAJourNouvelleFinProlongation);

document.getElementById("dureeProlongation")
    .addEventListener("change", mettreAJourNouvelleFinProlongation);


/* ============================================================
   DATE — DERNIER JOUR DE TRAVAIL
============================================================ */

const champDernierJourTravail = document.getElementById(
    "dernierJourTravailBloc"
);

if (champDernierJourTravail) {

    flatpickr.l10ns.fr.firstDayOfWeek = 0;

    flatpickr(champDernierJourTravail, {

        locale: "fr",
        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "j F Y",
        allowInput: false,

        onReady: function(selectedDates, dateStr, instance) {

            const boutonAujourdHui = document.createElement("button");

            boutonAujourdHui.type = "button";
            boutonAujourdHui.textContent = "Aujourd'hui";

            boutonAujourdHui.addEventListener("click", () => {

                instance.setDate(new Date(), true);
                instance.close();

            });

            instance.calendarContainer.appendChild(boutonAujourdHui);

        }

    });

}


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
   INFO-BULLE — POURCENTAGES FRÉQUENTS
============================================================ */

document.querySelectorAll(".information-pourcentage").forEach(bouton => {

    bouton.addEventListener("click", () => {

        const infoBulle = bouton.parentElement.querySelector(
            ".info-bulle-pourcentage"
        );

        const estOuverte = !infoBulle.hidden;

        // FERMER TOUTES LES INFO-BULLES

        document.querySelectorAll(".info-bulle-pourcentage").forEach(info => {
            info.hidden = true;
        });

        document.querySelectorAll(".information-pourcentage").forEach(element => {
            element.setAttribute("aria-expanded", "false");
        });


        // OUVRIR OU FERMER L'INFO-BULLE SÉLECTIONNÉE

        if (!estOuverte) {

            infoBulle.hidden = false;
            bouton.setAttribute("aria-expanded", "true");

        }

    });

});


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


etapesActives = ["typeReduction"];

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;