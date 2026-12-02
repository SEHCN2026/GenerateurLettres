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

function genererAnneesScolaires(typeReduction) {

    const configurations = {
    	cyclique: {
	    idDebut: "anneeDebutCyclique",
	    idConteneur: "lignesAnneesCyclique"
    	},
    	bloc: {
	    idDebut: "anneeDebutBloc",
	    idConteneur: "lignesAnneesBloc"
    	},
    	groupes: {
	    idDebut: "anneeDebutGroupes",
	    idConteneur: "lignesAnneesGroupes"
    	}
    };

    const configuration = configurations[typeReduction];

    if (!configuration) {
	return;
    }

    const anneeDebut = Number(obtenirValeur(configuration.idDebut));
    const conteneur = document.getElementById(configuration.idConteneur);


    if (!conteneur) {
	return;
    }

    const anciennesValeurs = {

    	pourcentages: Array.from(
            conteneur.querySelectorAll('input[name$="_pourcentage"]')
    	).map(champ => champ.value),

    	dates: Array.from(
            conteneur.querySelectorAll('input[name="bloc_dateFin"]')
    	).map(champ => champ.value)

    };

    conteneur.replaceChildren();

    if (
	!Number.isInteger(anneeDebut) ||
	anneeDebut < 2027
    ) {
	return;
    }

    for (let i = 0; i < 5; i++) {

	const debut = anneeDebut + i;
	const fin = debut + 1;

 	const annee = `${debut}-${fin}`;

	const ligne = document.createElement("div");
	ligne.className = "ligne-annee-retraite";

	const titre = document.createElement("h4");
	titre.textContent = `${debut}-${fin}`;

	const etiquettePourcentage = document.createElement("label");
	etiquettePourcentage.htmlFor = `${typeReduction}_pourcentage_${i}`;
	etiquettePourcentage.textContent = "Pourcentage de travail souhaité";

	const pourcentage = document.createElement("input");

	pourcentage.type = "text";
	pourcentage.inputMode = "decimal";
	pourcentage.id = `${typeReduction}_pourcentage_${i}`;
	pourcentage.name = `${typeReduction}_pourcentage`;
	pourcentage.required = true;
	pourcentage.value = anciennesValeurs.pourcentages[i] || "";
	pourcentage.dataset.annee = annee;
	pourcentage.placeholder = "Ex. : 80 %";

	pourcentage.addEventListener("blur", () => {
	    formaterPourcentage(pourcentage.id);
	});

	ligne.append(titre, etiquettePourcentage, pourcentage);

	if (typeReduction === "bloc") {

	    const etiquetteDate = document.createElement("label");
	    etiquetteDate.htmlFor = `bloc_dateFin_${i}`;
	    etiquetteDate.textContent = "Dernière journée de travail";

	    const date = document.createElement("input");

	    date.type = "text";
	    date.id = `bloc_dateFin_${i}`;
	    date.name = "bloc_dateFin";
	    date.required = true;
	    date.value = anciennesValeurs.dates[i] || "";
	    date.dataset.annee = annee;

	    ligne.append(etiquetteDate, date);

	    flatpickr.l10ns.fr.firstDayOfWeek = 0;

	    flatpickr(date, {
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

	conteneur.appendChild(ligne);

    }

}


/* ============================================================
   DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirLettresApplicables() {

    const typeReduction = obtenirReponse("typeReduction");

    if (typeReduction === "cyclique") {
	return ["102"];
    }

    if (typeReduction === "bloc") {
	return ["101"];
    }

    if (typeReduction === "groupes") {
	return ["109"];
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


    const typeReduction = obtenirReponse("typeReduction") || "";

    const annees = [];

    for (let i = 0; i < 5; i++) {

	const debut = typeReduction === "cyclique"
	    ? "cyclique"
	    : "bloc";

	const pourcentage = obtenirValeurPourcentage(
	    `${debut}_pourcentage_${i}`
	);

	const anneeDebut = Number(
	    obtenirValeur(
		typeReduction === "cyclique"
		    ? "anneeDebutCyclique"
		    : "anneeDebutBloc"
	    )
	);

        const annee = anneeDebut + i;

        const donneesAnnee = {
            anneeScolaire: `${annee}-${annee + 1}`,
            pourcentage: pourcentage
        };

        if (typeReduction === "bloc") {

            donneesAnnee.dateFinTravail = formaterDateLettre(
                obtenirValeur(`bloc_dateFin_${i}`)
            );

        }

        annees.push(donneesAnnee);

    }


    const donneesLettre = {

        // TYPE DE RÉDUCTION

        typeReduction: typeReduction,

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

        annees: annees,
	anneeScolaireDebut: annees[0].anneeScolaire,

	annee1: typeReduction === "bloc"
	    ? `Année scolaire ${annees[0].anneeScolaire} : ${annees[0].pourcentage} % de ma tâche (début de l’année jusqu’au ${annees[0].dateFinTravail})`
	    : `Année scolaire ${annees[0].anneeScolaire} : ${annees[0].pourcentage} % de ma tâche`,

	annee2: typeReduction === "bloc"
	    ? `Année scolaire ${annees[1].anneeScolaire} : ${annees[1].pourcentage} % de ma tâche (début de l’année jusqu’au ${annees[1].dateFinTravail})`
	    : `Année scolaire ${annees[1].anneeScolaire} : ${annees[1].pourcentage} % de ma tâche`,

	annee3: typeReduction === "bloc"
	    ? `Année scolaire ${annees[2].anneeScolaire} : ${annees[2].pourcentage} % de ma tâche (début de l’année jusqu’au ${annees[2].dateFinTravail})`
	    : `Année scolaire ${annees[2].anneeScolaire} : ${annees[2].pourcentage} % de ma tâche`,

	annee4: typeReduction === "bloc"
	    ? `Année scolaire ${annees[3].anneeScolaire} : ${annees[3].pourcentage} % de ma tâche (début de l’année jusqu’au ${annees[3].dateFinTravail})`
	    : `Année scolaire ${annees[3].anneeScolaire} : ${annees[3].pourcentage} % de ma tâche`,

	annee5: typeReduction === "bloc"
	    ? `Année scolaire ${annees[4].anneeScolaire} : ${annees[4].pourcentage} % de ma tâche (début de l’année jusqu’au ${annees[4].dateFinTravail})`
	    : `Année scolaire ${annees[4].anneeScolaire} : ${annees[4].pourcentage} % de ma tâche`,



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

    const typeReduction = obtenirReponse("typeReduction");

    const lettres = obtenirLettresApplicables();


    // RÉINITIALISER LE RÉSUMÉ

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // SITUATION

    ajouterBlocResume("Votre situation", [

        [
            "Type de réduction",
            obtenirLibelleRadio("typeReduction")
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

    const details = [];

    const anneeDebut = Number(
        obtenirValeur(
            typeReduction === "cyclique"
                ? "anneeDebutCyclique"
                : "anneeDebutBloc"
        )
    );


    for (let i = 0; i < 5; i++) {

        const annee = anneeDebut + i;

        const pourcentage = obtenirValeurPourcentage(
            `${typeReduction}_pourcentage_${i}`
        );

        const pourcentageFormate = pourcentage !== ""
            ? `${pourcentage.toLocaleString("fr-CA", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })} %`
            : "";


        details.push([
            `Année scolaire ${annee}-${annee + 1}`,
            pourcentageFormate
        ]);


        if (typeReduction === "bloc") {

            details.push([
                `Dernière journée de travail (${annee}-${annee + 1})`,
                formaterDateVerification(
                    obtenirValeur(`bloc_dateFin_${i}`)
                )
            ]);

        }

    }


    ajouterBlocResume("Détails de la demande", details);


    // LETTRES APPLICABLES

    const descriptionsLettres = {

        "101": "Retraite progressive en fin d'année – demande initiale",
        "102": "Retraite progressive répartie – demande initiale"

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

    const typeReduction = obtenirReponse("typeReduction");


    // MASQUER LES BLOCS DE DÉTAILS

    const blocs = [
        "blocCyclique",
        "blocEnBloc",
        "blocNombreGroupes"
    ];

    blocs.forEach(id => afficherBloc(id, false));


    // RÉINITIALISER LES CHAMPS OBLIGATOIRES

    definirObligatoire("anneeDebutCyclique", false);
    definirObligatoire("anneeDebutBloc", false);


    // RÉDUCTION CYCLIQUE

    if (typeReduction === "cyclique") {

        afficherBloc("blocCyclique", true);

        definirObligatoire("anneeDebutCyclique", true);

        genererAnneesScolaires("cyclique");

    }


    // RÉDUCTION EN BLOC

    if (typeReduction === "bloc") {

        afficherBloc("blocEnBloc", true);

        definirObligatoire("anneeDebutBloc", true);

        genererAnneesScolaires("bloc");

    }


    // RÉDUCTION DU NOMBRE DE GROUPES

    if (typeReduction === "groupes") {

        afficherBloc("blocNombreGroupes", true);

	definirObligatoire("anneeDebutGroupes", true);

	genererAnneesScolaires("groupes");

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


    // TYPE DE RÉDUCTION

    if (nomEtape === "typeReduction") {

        const typeReduction = obtenirReponse("typeReduction");

        if (!typeReduction) {

            const champ = document.querySelector(
                'input[name="typeReduction"]'
            );

            afficherModaleValidation(
                "Veuillez sélectionner le type de réduction souhaité.",
                champ
            );

            return false;

        }

        if (typeReduction === "groupes") {

            const champ = document.querySelector(
                'input[name="typeReduction"][value="groupes"]'
            );

            afficherModaleValidation(
                "Cette démarche sera disponible dans une prochaine version.",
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

        const champs = document.querySelectorAll(
            "#etapeDetails input, #etapeDetails select"
        );


        for (const champ of champs) {

            if (
                champ.required &&
                !champ.closest("[hidden]") &&
                !champ.value.trim()
            ) {

		let message;

		if (champ.name.endsWith("_pourcentage")) {

		    message = `Veuillez indiquer le pourcentage de travail souhaité pour l’année scolaire ${champ.dataset.annee}.`;

		} else if (champ.name === "bloc_dateFin") {

		    message = `Veuillez indiquer la dernière journée de travail pour l'année scolaire ${champ.dataset.annee}.`;

		} else {

		    message = `Veuillez remplir le champ « ${obtenirLibelleChamp(champ)} ».`;
                
		}

		afficherModaleValidation(message, champ);

                return false;

            }

        }


        // VÉRIFIER LES POURCENTAGES

        const typeReduction = obtenirReponse("typeReduction");

        for (let i = 0; i < 5; i++) {

            const champ = document.getElementById(
                `${typeReduction}_pourcentage_${i}`
            );

            if (!champ) {
                continue;
            }

            const pourcentage = obtenirValeurPourcentage(champ.id);

            if (
                !Number.isFinite(pourcentage) ||
                pourcentage < 1 ||
                pourcentage > 100
            ) {

                afficherModaleValidation(
                    "Chaque pourcentage de travail doit être compris entre 1 % et 100 %.",
                    champ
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
    'input[name="typeReduction"]'
).forEach(champ => {

    champ.addEventListener("change", () => {

        mettreAJourChampsDetails();

    });

});


document.getElementById("anneeDebutCyclique")
    .addEventListener("input", () => {

        genererAnneesScolaires("cyclique");

    });


document.getElementById("anneeDebutBloc")
    .addEventListener("input", () => {

        genererAnneesScolaires("bloc");

    });


document.getElementById("anneeDebutGroupes")
    .addEventListener("input", () => {

        genererAnneesScolaires("groupes");

    });


["anneeDebutCyclique", "anneeDebutBloc", "anneeDebutGroupes"]
    .forEach(id => {

        const champ = document.getElementById(id);

        champ.addEventListener("input", () => {

            champ.value = champ.value
                .replace(/\D/g, "")
                .slice(0, 4);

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
   INFO-BULLE — POURCENTAGES FRÉQUENTS
============================================================ */

document.querySelectorAll(".information-pourcentage").forEach(bouton => {

    bouton.addEventListener("click", () => {

	const infoBulle = bouton.nextElementSibling;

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