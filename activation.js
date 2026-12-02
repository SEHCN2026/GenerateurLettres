/* ============================================================
   SITUATIONS PARTICULIÈRES
   Gestion des démarches désactivables
============================================================ */


/* ============================================================
   1. CONFIGURATION
============================================================ */

const CLE_DISPONIBILITES =
    "generateurLettres_disponibilites_v1";


/* ============================================================
   2. LECTURE DES DISPONIBILITÉS
============================================================ */

function lireDisponibilites() {

    try {

	const donnees = localStorage.getItem(
	    CLE_DISPONIBILITES
 	);

	return donnees
	    ? JSON.parse(donnees)
	    : {};

    }

    catch (erreur) {

	console.error(
	    "Impossible de lire les disponibilités.",
	    erreur
	);

	return {};

    }

}

function estDemarcheDisponible(cle) {

    const disponibilites = lireDisponibilites();

    // Par défaut, les démarches sont disponibles

    if (
	!disponibilites[cle] ||
	typeof disponibilites[cle].active !== "boolean"
    ) {

	return true;

    }

    return disponibilites[cle].active;

}


/* ============================================================
   3. MESSAGES
============================================================ */

function obtenirMessageIndisponibilite(cle) {

    const messages = {

	mutation:
	    "La demande de mutation est actuellement indisponible.",

	traitementDiffere:
	    "La demande de congé à traitement différé est actuellement indisponible.",

	congeSansSolde:
 	    "Les demandes de congé sans solde pour toute l'année et de réduction de tâche sont actuellement indisponibles."

    };

    return messages[cle] || "Cette option est actuellement indisponible.";

}


/* ============================================================
   4. DÉSACTIVATION DES ÉLÉMENTS
============================================================ */

function appliquerDisponibilite(element, cle) {

    const disponible = estDemarcheDisponible(cle);

    if (disponible) {

	element.classList.remove("demarche-indisponible");

	element.removeAttribute("aria-disabled");

	element.removeAttribute("title");

	return;

    }

    element.classList.add("demarche-indisponible");

    element.setAttribute("aria-disabled", "true");

    element.setAttribute(
	"title",
	obtenirMessageIndisponibilite(cle)
    );


    // Désactiver les champs contenus dans l'élément

    element.querySelectorAll(
	'input, button, select'
    ).forEach(champ => {
	champ.disabled = true;
    });

}


/* ============================================================
   5. PROTECTION DES INTERACTIONS
============================================================ */

function initialiserProtectionDisponibilites() {

    document.querySelectorAll(
	"[data-disponibilite]"
    ).forEach(element => {

	const cle = element.dataset.disponibilite;

	appliquerDisponibilite(element, cle);

    });


    // Bloquer les clics sur les éléments indisponibles

    document.addEventListener(
	"click",
	function(evenement) {

	    const element = evenement.target.closest(
		"[data-disponibilite]"
	    );

	    if (!element) {
		return;
	    }

	    const cle = element.dataset.disponibilite;

	    if (!estDemarcheDisponible(cle)) {

		evenement.preventDefault();

		evenement.stopImmediatePropagation();

	    }
	},
	true
    );


    // Bloquer la sélection au clavier

    document.addEventListener(
	"keydown",
	function(evenement) {

 	    const element = evenement.target.closest(
		"[data-disponibilite]"
	    );

 	    if (!element) {
		return;
	    }

	    const cle = element.dataset.disponibilite;

	    if (
		!estDemarcheDisponible(cle) &&
		["Enter", " ", "Spacebar"].includes(evenement.key)
	    ) {

		evenement.preventDefault();

		evenement.stopImmediatePropagation();

	    }

	},
	true
    );

}


/* ============================================================
   6. PROTECTION DES PAGES ACCESSIBLES DIRECTEMENT
============================================================ */

function verifierDisponibilitePage() {

    const cle = document.body.dataset.demarcheDisponibilite;

    if (!cle || estDemarcheDisponible(cle)) {
        return;
    }


    const message = document.createElement("div");

    message.className = "message message-avertissement";

    message.textContent = obtenirMessageIndisponibilite(cle);


    const contenu = document.querySelector("main");

    if (contenu) {

        contenu.prepend(message);

    }


    // Bloquer les commandes de poursuite et de génération.

    document.querySelectorAll(
        "#boutonCommencer, #boutonContinuer, #boutonGenererPDF"
    ).forEach(bouton => {

        bouton.disabled = true;

    });

}


/* ============================================================
   7. DÉMARRAGE
============================================================ */

function initialiserSituationsParticulieres() {

    initialiserProtectionDisponibilites();

    verifierDisponibilitePage();

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiserSituationsParticulieres
    );

}

else {

    initialiserSituationsParticulieres();

}