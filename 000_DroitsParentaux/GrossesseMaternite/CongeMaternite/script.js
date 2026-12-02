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


/* ============================================================
   ÉTAPES DISPONIBLES
============================================================ */

const toutesLesEtapes = {

    typeConge: document.getElementById("etapeTypeConge"),
    admissibilite: document.getElementById("etapeAdmissibilite"),
    emploi: document.getElementById("etapeEmploi"),
    adoptionConjoint: document.getElementById("etapeAdoptionConjoint"),
    coordonnees: document.getElementById("etapeCoordonnees"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")

};

let etapesActives = ["typeConge"];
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


/* ============================================================
   DÉTERMINATION DES LETTRES APPLICABLES
============================================================ */

function obtenirLettresApplicables() {

    const typeConge = obtenirReponse("typeConge");
    const admissibilite = obtenirReponse("admissibiliteRQAP");
    const situationEmploi = obtenirReponse("situationEmploi");
    const adoptionConjoint = obtenirReponse("adoptionConjoint");


    // CONGÉ DE MATERNITÉ

    if (typeConge === "maternite") {

        if (admissibilite === "non") {

            return ["002"];

        }

        if (admissibilite === "oui") {

            if (situationEmploi === "avecContrat") {

                return ["001-A"];

            }

            if (situationEmploi === "sansContrat") {

                return ["001-B"];

            }

        }

    }


    // CONGÉ DE PATERNITÉ

    if (typeConge === "paternite") {

        if (situationEmploi === "avecContrat") {

            return ["004", "005-A"];

        }

        if (situationEmploi === "sansContrat") {

            return ["004", "005-B"];

        }

    }


    // CONGÉ POUR ADOPTION

    if (typeConge === "adoption") {

	// ADOPTION DE L'ENFANT DU CONJOINT

	if (adoptionConjoint === "oui") {
	    return ["007"];
	}

	// ADOPTION AUTRE

        if (situationEmploi === "avecContrat") {
	    const lettres = ["004", "006-A"];

	    if (
		document.getElementById("congeEnVueAdoption")?.value === "oui"
	    ) {
		lettres.push("008");
 	    }

	    return lettres;

	}


        if (situationEmploi === "sansContrat") {
	    const lettres = ["004", "006-B"];

	    if (
		document.getElementById("congeEnVueAdoption")?.value === "oui"
	    ) {
		lettres.push("008");
 	    }

	    return lettres;

	}

    }


    return [];

}


/* ============================================================
   RÉSUMÉ DE LA DEMANDE
============================================================ */

const resumeDemande = document.getElementById("resumeDemande");
const lettresApplicables = document.getElementById("lettresApplicables");

let signatureData = null;
let signatureImportee = false;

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


function formaterDateHTML(valeur) {

    const dateFormatee = formaterDateLettre(valeur);

    return dateFormatee.replace(
        /^1er(?=\s)/,
        '1<sup>er</sup>'
    );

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


    // RÉCUPÉRER LA VALEUR D'UN CHAMP

    function obtenirValeur(id) {

        const champ = document.getElementById(id);

        return champ ? champ.value.trim() : "";

    }


    // DONNÉES SPÉCIFIQUES À LA LETTRE 004

    const typeConge = obtenirReponse("typeConge");

    const estNaissance = typeConge === "paternite";

    const evenement = estNaissance
	? "la naissance"
	: "l'adoption";

    const nomEvenement = estNaissance
	? "naissance"
	: "adoption";

    const clause = estNaissance
	? "5-13.21 A)"
	: "5-13.22";

    const evenementEstival = obtenirValeur("evenementEstival");

    const dateDebutCinqJours = formaterDateLettre(
	obtenirValeur("dateDebutCinqJours")
    );

    const dateFinCinqJours = formaterDateLettre(
	obtenirValeur("dateFinCinqJours")
    );

    const dateEvenement = formaterDateLettre(
	obtenirValeur("dateEvenement")
    );

    const dateDebutReportEvenement = formaterDateLettre(
	obtenirValeur("dateDebutReportEvenement")
    );

    const dateFinReportEvenement = formaterDateLettre(
	obtenirValeur("dateFinReportEvenement")
    );


    // PARAGRAPHE D'ABSENCE

    let paragrapheAbsence = "";

    if (evenementEstival === "oui") {

	paragrapheAbsence =
	    `Par la présente, conformément à la clause ${clause} et considérant que ${evenement} de mon enfant est prévue avoir lieu durant la période estivale, je vous demande de reporter mon absence aux fins d’un congé à l’occasion de ${evenement} aux dates suivantes : du ${dateDebutReportEvenement} jusqu’au ${dateFinReportEvenement}.`;

    } else {

	paragrapheAbsence =
	    `Par la présente, conformément à la clause ${clause}, je vous avise de mon absence aux fins d’un congé à l’occasion de ${evenement} à compter du ${dateDebutCinqJours} jusqu’au ${dateFinCinqJours}.`;

    }


    // PREUVE DE NAISSANCE OU D'ADOPTION

    const phrasePreuve = 
	`Ci-joint une preuve de ${evenement} de mon enfant le ${dateEvenement}.`;


    // CONSTRUIRE L'OBJET COMMUN

    const donneesLettre = {

        // SITUATION

        typeConge: obtenirReponse("typeConge") || "",

        admissibiliteRQAP: obtenirReponse("admissibiliteRQAP") || "",

        situationEmploi: obtenirReponse("situationEmploi") || "",

        adoptionConjoint: obtenirReponse("adoptionConjoint") || "",


        // COORDONNÉES

        prenom: obtenirValeur("prenom"),

        nom: obtenirValeur("nom"),

        matricule: obtenirValeur("matricule"),

        adresse: obtenirValeur("adresse"),

        ville: obtenirValeur("ville"),

        codePostal: obtenirValeur("codePostal"),


        // DATE DE GÉNÉRATION

        dateGeneration: formaterDateLettre(dateISO),


        // DATES DU CONGÉ

        dateDebutConge: formaterDateLettre(
            obtenirValeur("dateDebutConge")
        ),

        dateFinConge: formaterDateLettre(
            obtenirValeur("dateFinConge")
        ),


        // REPORT ESTIVAL

        reportEstival: obtenirValeur("reportEstival"),

        dateDebutReport: formaterDateLettre(
            obtenirValeur("dateDebutReport")
        ),

        dateFinReport: formaterDateLettre(
            obtenirValeur("dateFinReport")
        ),


        // INDEMNITÉ DE 12 SEMAINES

        dateDebutIndemnite: formaterDateLettre(
            obtenirValeur("dateDebutIndemnite")
        ),

        dateFinIndemnite: formaterDateLettre(
            obtenirValeur("dateFinIndemnite")
        ),

        // CONGÉ SANS TRAITEMENT EN VUE DE L'ADOPTION

        dateDebutCongeEnVueAdoption: formaterDateLettre(
            obtenirValeur("dateDebutCongeEnVueAdoption")
        ),

        dateFinCongeEnVueAdoption: formaterDateLettre(
            obtenirValeur("dateFinCongeEnVueAdoption")
        ),

        // ASSURANCES COLLECTIVES

        regimesAssurance: {

            continuer: "continuer",

            cesser: "cesser"

        }[obtenirValeur("regimesAssurance")] || "",


        // RÉGIME RQAP

        regimeRQAP: {

            base: "de base",

            particulier: "particulier"

        }[obtenirValeur("regimeRQAP")] || "",


        // DATE DE NAISSANCE OU D'ADOPTION

        dateEvenement: dateEvenement,

	// DONNÉES DE LA LETTRE 004

	evenement: evenement,

	paragrapheAbsence: paragrapheAbsence,

 	phrasePreuve: phrasePreuve,

	dateDebutCinqJours: dateDebutCinqJours,

	dateFinCinqJours: dateFinCinqJours,

	// REPORT DU CONG. DE 5 JOURS

	evenementEstival: obtenirValeur("evenementEstival"),

	dateDebutReportEvenement: formaterDateLettre(
	    obtenirValeur("dateDebutReportEvenement")
	),

	dateFinReportEvenement: formaterDateLettre(
	    obtenirValeur("dateFinReportEvenement")
	),


        // SIGNATURE

        signatureData: signatureData,

        signatureImportee: signatureImportee

    };


    return donneesLettre;

}


/* ============================================================
   CHARGEMENT ET PRÉPARATION DES MODÈLES DE LETTRES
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
 	contenu.innerHTML = valeur;

	ligne.append(etiquette, contenu);
	liste.appendChild(ligne);

    });

    bloc.append(titreBloc, liste);
    resumeDemande.appendChild(bloc);

}


function mettreAJourVerification() {

    const typeConge = obtenirReponse("typeConge");
    const admissibilite = obtenirReponse("admissibiliteRQAP");
    const situationEmploi = obtenirReponse("situationEmploi");
    const adoptionConjoint = obtenirReponse("adoptionConjoint");

    const lettres = obtenirLettresApplicables();


    // RÉINITIALISER LE RÉSUMÉ

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // SITUATION

    const situation = [

	[
	    "Type de congé",
	    obtenirLibelleRadio("typeConge")
	]
    ];

    if (typeConge === "maternite") {
	situation.push([
	    "Admissibilité au RQAP",
	    obtenirLibelleRadio("admissibiliteRQAP")
	]);

    }

    if (typeConge === "paternite" ||
	typeConge === "adoption" ||
	admissibilite === "oui"
    ) {
	situation.push([
	    "Situation d'emploi",
	    obtenirLibelleRadio("situationEmploi")
	]);

    }

    if (typeConge === "adoption") {
	situation.push([
	    "Adoption de l'enfant du conjoint",
	    obtenirLibelleRadio("adoptionConjoint")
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

    const details = [

	[
	    "Date de début du congé",
	    formaterDateHTML(
		document.getElementById("dateDebutConge").value
	    )
	],

	[
	    "Date de fin du congé",
	    formaterDateHTML(
		document.getElementById("dateFinConge").value
	    )
	]

    ];


    const reportEstival = document.getElementById("reportEstival").value;

    if (reportEstival) {
	details.push([
	    "Chevauchement de la période estivale",
	    obtenirLibelleSelect("reportEstival")
	]);

    }

    if (reportEstival === "oui") {

	details.push(
	    [
		"Début du report",
		formaterDateHTML(
		    document.getElementById("dateDebutReport").value
		)
	    ],
	    [
		"Fin du report",
		formaterDateHTML(
		    document.getElementById("dateFinReport").value
		)
	    ]
	);

    }

    if (lettres.includes("002")) {

	details.push(
	    [
		"Début de l'indemnité",
		formaterDateHTML(
		    document.getElementById("dateDebutIndemnite").value
		)
	    ],
	    [
		"Fin de l'indemnité",
		formaterDateHTML(
		    document.getElementById("dateFinIndemnite").value
		)
	    ]
	);

    }

    // CONGÉ SANS TRAITEMENT EN VUE DE L'ADOPTION – LETTRE 008

    if (lettres.includes("008")) {

        details.push(
            [
                "Début du congé sans traitement en vue de l'adoption",
                formaterDateHTML(
                    document.getElementById("dateDebutCongeEnVueAdoption").value
                )
            ],
            [
                "Fin du congé sans traitement en vue de l'adoption",
                formaterDateHTML(
                    document.getElementById("dateFinCongeEnVueAdoption").value
                )
            ]
        );

    }

    if (document.getElementById("regimesAssurance").value) {

	details.push([
	    "Régimes d'assurance",
	    obtenirLibelleSelect("regimesAssurance")
	]);

    }

    if (document.getElementById("regimeRQAP").value) {
	details.push([
	    "Régime du RQAP",
	    obtenirLibelleSelect("regimeRQAP")
	]);

    }

    if (
	typeConge === "paternite" ||
	typeConge === "adoption"
    ) {

	details.push(
	    [
	    	typeConge === "paternite"
		    ? "Date de naissance"
		    : "Date d'adoption",
	    	formaterDateHTML(
		    document.getElementById("dateEvenement").value
	    	)
	    ],
	    [
		"Début du congé de cinq jours",
		formaterDateHTML(
		    document.getElementById("dateDebutCinqJours").value
		)
	    ],
	    [
		"Fin du congé de cinq jours",
		formaterDateHTML(
		    document.getElementById("dateFinCinqJours").value
		)
	    ]
	);

    	const evenementEstival = document.getElementById("evenementEstival").value;

    	details.push([
	    "Événement prévu durant la période estivale",
	    obtenirLibelleSelect("evenementEstival")
    	]);

    	if (evenementEstival === "oui") {

	    details.push(
	    	[
		    "Début du congé de cinq jours reporté",
		    formaterDateHTML(
		    	document.getElementById("dateDebutReportEvenement").value
		    )
	    	],
	    	[
		    "Fin du congé de cinq jours reporté",
		    formaterDateHTML(
		    	document.getElementById("dateFinReportEvenement").value
		    )
	    	]
	    );
    	}

    }

    ajouterBlocResume("Détails du congé", details);


    // LETTRES APPLICABLES

    const descriptionsLettres = {

        "001-A": "Congé de maternité avec contrat de travail",
        "001-B": "Congé de maternité sans contrat de travail",
        "002": "Congé de maternité sans admissibilité au RQAP",
        "004": "Congé à l'occasion de la naissance ou de l'adoption",
        "005-A": "Congé de paternité avec contrat de travail",
        "005-B": "Congé de paternité sans contrat de travail",
        "006-A": "Congé d'adoption avec contrat de travail",
        "006-B": "Congé d'adoption sans contrat de travail",
        "007": "Congé pour l'adoption de l'enfant de son conjoint ou de sa conjointe",
        "008": "Congé pour l'arrivée d'un enfant en vue d'une adoption"

    };

    const blocLettres = document.createElement("div");
    blocLettres.className = "bloc-resume";

    const titreLettres = document.createElement("h3");
    titreLettres.textContent = "Lettres à préparer";

    const introductionLettres = document.createElement("p");
    introductionLettres.className = "introduction-lettres";
    introductionLettres.textContent =
	"En fonction des renseignements inscrits, voici les modèles de lettres correspondant à votre situation.";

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

    const typeConge = obtenirReponse("typeConge");
    const admissibilite = obtenirReponse("admissibiliteRQAP");

    etapesActives = ["typeConge"];


    // CONGÉ DE MATERNITÉ

    if (typeConge === "maternite") {

        etapesActives.push("admissibilite");

        if (admissibilite === "oui") {

            etapesActives.push("emploi");

        }

    }


    // CONGÉ DE PATERNITÉ

    else if (typeConge === "paternite") {

        etapesActives.push("emploi");

    }


    // CONGÉ POUR ADOPTION

    else if (typeConge === "adoption") {

        etapesActives.push(
            "emploi",
            "adoptionConjoint"
        );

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

    // Masquer toutes les étapes.

    Object.values(toutesLesEtapes).forEach(etape => {

        etape.hidden = true;

    });


    // Afficher l'étape actuelle.

    const nomEtape = etapesActives[etapeActuelle];

    toutesLesEtapes[nomEtape].hidden = false;


    // Calculer la progression.

    const totalEtapes = etapesActives.length;
    const numeroActuel = etapeActuelle + 1;

    numeroEtape.textContent = `ÉTAPE ${numeroActuel}`;
    compteurEtapes.textContent = `${numeroActuel} sur ${totalEtapes}`;

    const pourcentage = (numeroActuel / totalEtapes) * 100;

    progression.style.width = `${pourcentage}%`;

    barreProgression.setAttribute("aria-valuemax", totalEtapes);
    barreProgression.setAttribute("aria-valuenow", numeroActuel);


    // Gérer les boutons de navigation.

    boutonPrecedent.hidden = etapeActuelle === 0;

    boutonContinuer.hidden = etapeActuelle === totalEtapes - 1;


    // Mettre à jour les champs conditionnels.

    if (nomEtape === "details") {

        mettreAJourChampsDetails();

    }

    // Mettre à jour le résumé et la signature.

    if (nomEtape === "verification") {

	mettreAJourVerification();

	initialiserZoneSignature();

    }


    // Faire défiler jusqu'au formulaire.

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
   MISE À JOUR DES DÉTAILS DU CONGÉ
============================================================ */

function mettreAJourChampsDetails() {

    const typeConge = obtenirReponse("typeConge");

    const adoptionConjoint = obtenirReponse("adoptionConjoint");

    const estAdoptionConjoint = (
	typeConge === "adoption" &&
	adoptionConjoint === "oui"
    );

    const lettres = obtenirLettresApplicables();


    // DÉTERMINER LES CHAMPS À AFFICHER

    const lettreSansContrat = [

        "001-B",
        "005-B",
        "006-B"

    ].some(lettre => lettres.includes(lettre));


    const demandeIndemnite = lettres.includes("002");


    const demandeAssurances = [

        "001-A", "001-B", "002",
        "005-A", "005-B",
        "006-A", "006-B",
        "007", "008"

    ].some(lettre => lettres.includes(lettre));


    const demandeRQAP = [

        "001-A", "001-B",
        "005-A", "005-B",
        "006-A", "006-B"

    ].some(lettre => lettres.includes(lettre));


    const demandeDateEvenement = (

        typeConge === "paternite" ||
        typeConge === "adoption"

    );


    // CONGÉ SANS TRAITEMENT EN VUE DE L'ADOPTION

    const demandeCongeEnVueAdoption = (
        typeConge === "adoption" &&
        !estAdoptionConjoint
    );

    const congeEnVueAdoption = document.getElementById(
        "congeEnVueAdoption"
    );

    if (!demandeCongeEnVueAdoption && congeEnVueAdoption) {
	congeEnVueAdoption.value = "";
    }

    const afficherDatesCongeEnVueAdoption = (
        demandeCongeEnVueAdoption &&
        congeEnVueAdoption?.value === "oui"
    );

    afficherBloc(
        "blocQuestionCongeEnVueAdoption",
        demandeCongeEnVueAdoption
    );

    afficherBloc(
        "blocDatesCongeEnVueAdoption",
        afficherDatesCongeEnVueAdoption
    );

    definirObligatoire(
        "congeEnVueAdoption",
        demandeCongeEnVueAdoption
    );

    definirObligatoire(
        "dateDebutCongeEnVueAdoption",
        afficherDatesCongeEnVueAdoption
    );

    definirObligatoire(
        "dateFinCongeEnVueAdoption",
        afficherDatesCongeEnVueAdoption
    );

    if (!afficherDatesCongeEnVueAdoption) {

        document.getElementById("dateDebutCongeEnVueAdoption").value = "";
        document.getElementById("dateFinCongeEnVueAdoption").value = "";

    }


    // DATES DU CONGÉ PRINCIPAL

    afficherBloc("blocCongePrincipal", !estAdoptionConjoint);

    definirObligatoire("dateDebutConge", !estAdoptionConjoint);
    definirObligatoire("dateFinConge", !estAdoptionConjoint);

    if (estAdoptionConjoint) {
	document.getElementById("dateDebutConge").value = "";
	document.getElementById("dateFinConge").value = "";
    }


    const titreCongePrincipal = document.getElementById("titreCongePrincipal");

    if (typeConge === "maternite") {

        titreCongePrincipal.textContent = "Période du congé de maternité";

    }

    else if (typeConge === "paternite") {

        titreCongePrincipal.textContent = "Congé de paternité";

    }

    else if (typeConge === "adoption") {

        titreCongePrincipal.textContent = "Congé d'adoption";

    }


    // REPORT ESTIVAL DU CONGÉ PRINCIPAL
    // Affiché uniquement sans contrat.

    afficherBloc("blocReportEstival", lettreSansContrat);

    const reportEstival = document.getElementById("reportEstival");


    if (!lettreSansContrat) {

        reportEstival.value = "";

        document.getElementById("dateDebutReport").value = "";
        document.getElementById("dateFinReport").value = "";

    }


    definirObligatoire("reportEstival", lettreSansContrat);


    const afficherDatesReport = (

        lettreSansContrat &&
        reportEstival.value === "oui"

    );


    afficherBloc("datesReportEstival", afficherDatesReport);

    definirObligatoire("dateDebutReport", afficherDatesReport);
    definirObligatoire("dateFinReport", afficherDatesReport);


    if (!afficherDatesReport) {

        document.getElementById("dateDebutReport").value = "";
        document.getElementById("dateFinReport").value = "";

    }


    // INDEMNITÉ DE 12 SEMAINES

    afficherBloc("blocIndemnite", demandeIndemnite);

    definirObligatoire("dateDebutIndemnite", demandeIndemnite);
    definirObligatoire("dateFinIndemnite", demandeIndemnite);


    if (!demandeIndemnite) {

        document.getElementById("dateDebutIndemnite").value = "";
        document.getElementById("dateFinIndemnite").value = "";

    }


    // RÉGIMES D'ASSURANCE

    afficherBloc("blocAssurances", demandeAssurances);

    definirObligatoire("regimesAssurance", demandeAssurances);


    if (!demandeAssurances) {

        document.getElementById("regimesAssurance").value = "";

    }


    // RÉGIME DU RQAP

    afficherBloc("blocRegimeRQAP", demandeRQAP);

    definirObligatoire("regimeRQAP", demandeRQAP);


    if (!demandeRQAP) {

        document.getElementById("regimeRQAP").value = "";

    }


    // DATE DE NAISSANCE OU D'ADOPTION

    afficherBloc("blocDateEvenement", demandeDateEvenement);

    definirObligatoire("dateEvenement", demandeDateEvenement);

    const labelDateEvenement = document.getElementById("labelDateEvenement");


    if (typeConge === "paternite") {

        labelDateEvenement.textContent = "Date de naissance";

    }

    else if (typeConge === "adoption") {

        labelDateEvenement.textContent = "Date d'adoption";

    }


    if (!demandeDateEvenement) {

        document.getElementById("dateEvenement").value = "";

    }


    // CONGÉ DE CINQ JOURS – LETTRE 004

    afficherBloc("blocCongeCinqJours", demandeDateEvenement);

    definirObligatoire("dateDebutCinqJours", demandeDateEvenement);
    definirObligatoire("dateFinCinqJours", demandeDateEvenement);

    const demandeEvenementEstival = (
	demandeDateEvenement &&
	!estAdoptionConjoint
    );

    afficherBloc("blocEvenementEstival", demandeEvenementEstival);

    definirObligatoire("evenementEstival", demandeEvenementEstival);


    const evenementEstival = document.getElementById("evenementEstival");

    if (!demandeEvenementEstival) {
	evenementEstival.value = "";
    }


    // Afficher les dates de report uniquement si
    // l'événement est prévu durant la période estivale.

    const afficherDatesReportEvenement = (

        demandeEvenementEstival &&
        evenementEstival.value === "oui"

    );


    afficherBloc("datesReportEvenement", afficherDatesReportEvenement);

    definirObligatoire(
        "dateDebutReportEvenement",
        afficherDatesReportEvenement
    );

    definirObligatoire(
        "dateFinReportEvenement",
        afficherDatesReportEvenement
    );


    // Réinitialiser les champs si le congé de cinq jours
    // ne s'applique pas.

    if (!demandeDateEvenement) {

        evenementEstival.value = "";

        document.getElementById("dateDebutCinqJours").value = "";
        document.getElementById("dateFinCinqJours").value = "";

    }


    // Réinitialiser les dates de report si nécessaire.

    if (!afficherDatesReportEvenement) {

        document.getElementById("dateDebutReportEvenement").value = "";
        document.getElementById("dateFinReportEvenement").value = "";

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


    // TYPE DE CONGÉ

    if (nomEtape === "typeConge") {

        if (!obtenirReponse("typeConge")) {

            const champ = document.querySelector(
                'input[name="typeConge"]'
            );

            afficherModaleValidation(
                "Veuillez sélectionner le type de congé demandé.",
                champ
            );

            return false;

        }

    }


    // ADMISSIBILITÉ AU RQAP

    if (nomEtape === "admissibilite") {

        if (!obtenirReponse("admissibiliteRQAP")) {

            const champ = document.querySelector(
                'input[name="admissibiliteRQAP"]'
            );

            afficherModaleValidation(
                "Veuillez indiquer si vous êtes admissible au RQAP.",
                champ
            );

            return false;

        }

    }


    // SITUATION D'EMPLOI

    if (nomEtape === "emploi") {

        if (!obtenirReponse("situationEmploi")) {

            const champ = document.querySelector(
                'input[name="situationEmploi"]'
            );

            afficherModaleValidation(
                "Veuillez indiquer votre situation d'emploi.",
                champ
            );

            return false;

        }

    }


    // ADOPTION DE L'ENFANT DU CONJOINT

    if (nomEtape === "adoptionConjoint") {

        if (!obtenirReponse("adoptionConjoint")) {

            const champ = document.querySelector(
                'input[name="adoptionConjoint"]'
            );

            afficherModaleValidation(
                "Veuillez indiquer si vous adoptez l'enfant de votre conjoint ou de votre conjointe.",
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


    // DÉTAILS DU CONGÉ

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


        // VÉRIFIER LA CHRONOLOGIE DES DATES

        const debut = document.getElementById("dateDebutConge").value;
        const fin = document.getElementById("dateFinConge").value;


        if (debut && fin && fin < debut) {

            const champ = document.getElementById("dateFinConge");

            afficherModaleValidation(
                "La date de fin du congé doit être postérieure à la date de début.",
                champ
            );

            return false;

        }

	// VÉRIFIER LA CHRONOLOGIE DU CONGÉ DE CINQ JOURS

	const typeConge = obtenirReponse("typeConge");

	if (
    	    typeConge === "paternite" ||
    	    typeConge === "adoption"
	) {

    	const debutCinqJours = document.getElementById("dateDebutCinqJours").value;
    	const finCinqJours = document.getElementById("dateFinCinqJours").value;

    	if (
            debutCinqJours &&
            finCinqJours &&
            finCinqJours < debutCinqJours
    	) {

            const champ = document.getElementById("dateFinCinqJours");

            afficherModaleValidation(
            	"La date de fin du congé de cinq jours doit être postérieure à la date de début.",
            	champ
            );

            return false;

    	    }

        }


        // VÉRIFIER LA CHRONOLOGIE DU CONGÉ EN VUE DE L'ADOPTION

        if (
            obtenirReponse("typeConge") === "adoption" &&
            obtenirReponse("adoptionConjoint") !== "oui" &&
            document.getElementById("congeEnVueAdoption").value === "oui"
        ) {

            const debutCongeAdoption = document.getElementById(
                "dateDebutCongeEnVueAdoption"
            ).value;

            const finCongeAdoption = document.getElementById(
                "dateFinCongeEnVueAdoption"
            ).value;

            if (
                debutCongeAdoption &&
                finCongeAdoption &&
                finCongeAdoption < debutCongeAdoption
            ) {

                const champ = document.getElementById(
                    "dateFinCongeEnVueAdoption"
                );

                afficherModaleValidation(
                    "La date de fin du congé sans traitement en vue de l'adoption doit être postérieure à la date de début.",
                    champ
                );

                return false;

            }

        }

	const evenementEstival = document.getElementById("evenementEstival").value;

	if (evenementEstival === "oui") {

	    const debutReportEvenement = document.getElementById("dateDebutReportEvenement").value;
	    const finReportEvenement = document.getElementById("dateFinReportEvenement").value;

	    if (
		debutReportEvenement &&
		finReportEvenement &&
		finReportEvenement < debutReportEvenement
	    ) {

		const champ = document.getElementById("dateFinReportEvenement");

		afficherModaleValidation(
		    "La date de fin du congé reporté doit être postérieure à la date de début.",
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


    const nomEtape = etapesActives[etapeActuelle];


    // Reconstruire le parcours selon les réponses.

    if ([

        "typeConge",
        "admissibilite",
        "emploi",
        "adoptionConjoint"

    ].includes(nomEtape)) {

        construireParcours();

    }


    // Passer à l'étape suivante.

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
   AFFICHAGE DES DATES DE REPORT
============================================================ */

document.getElementById("reportEstival").addEventListener("change", () => {

    const afficher = (

        document.getElementById("reportEstival").value === "oui"

    );


    afficherBloc("datesReportEstival", afficher);

    definirObligatoire("dateDebutReport", afficher);
    definirObligatoire("dateFinReport", afficher);


    if (!afficher) {

        document.getElementById("dateDebutReport").value = "";
        document.getElementById("dateFinReport").value = "";

    }

});


/* ============================================================
   AFFICHAGE DES DATES DU REPORT – LETTRE 004
============================================================ */

document.getElementById("evenementEstival").addEventListener("change", () => {

    mettreAJourChampsDetails();

});


/* ============================================================
   INITIALISATION
============================================================ */

creerModaleValidation();

creerInterfaceSignature();

Object.values(toutesLesEtapes).forEach(etape => {

    etape.hidden = true;

});


etapesActives = ["typeConge"];

etapeActuelle = 0;

boutonPrecedent.hidden = true;
boutonContinuer.hidden = true;

const champCodePostal = document.getElementById("codePostal");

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


/* ============================================================
   AFFICHAGE DU CONGÉ EN VUE DE L'ADOPTION – LETTRE 008
============================================================ */

document.getElementById("congeEnVueAdoption").addEventListener("change", () => {

    mettreAJourChampsDetails();

});
