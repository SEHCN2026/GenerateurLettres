/* ============================================================
   RÉINITIALISATION DU FORMULAIRE
============================================================ */

function reinitialiserFormulaire() {


    // EFFACER LES CHAMPS

    const champs = sectionFormulaire.querySelectorAll(
	"input, select, textarea"
    );

    champs.forEach(champ => {

	if (champ.type === "radio" || champ.type === "checkbox") {
	    champ.checked = false;

	}

	else if (champ.tagName === "SELECT") {
	    champ.selectedIndex = 0;
	}

	else if (champ._flatpickr) {
	    champ._flatpickr.clear();
	}

	else {
	    champ.value = "";
	}
    });


    // EFFACER LA SIGNATURE

    const canvas = document.getElementById("zoneSignature");

    if (canvas) {
	const contexte = canvas.getContext("2d");

	contexte.clearRect(
	    0,
	    0,
	    canvas.width,
	    canvas.height
	);

    }

    signatureData = null;
    signatureImportee = false;


    // EFFACER LE RÉSUMÉ ET LES LETTRES

    resumeDemande.replaceChildren();
    lettresApplicables.replaceChildren();


    // RÉINITIALISER LE PARCOURS

    construireParcours();
    etapeActuelle = 0;

    Object.values(toutesLesEtapes).forEach(etape => {
	etape.hidden = true;
    });

    etapeCoordonnees.hidden = false;


    // RÉINITIALISER LA PROGRESSION

    numeroEtape.textContent = "ÉTAPE 1";
    compteurEtapes.textContent = `1 sur ${etapesActives.length}`;

    progression.style.width = "0%";

    barreProgression.setAttribute("aria-valuemax", etapesActives.length);
    barreProgression.setAttribute("aria-valuemin", 1);


    // MASQUER LES BOUTONS DE NAVIGATION

    boutonPrecedent.hidden = true;
    boutonContinuer.hidden = true;


    //REVENIR À LA PRÉSENTATION

    sectionFormulaire.hidden = true;
    sectionPresentation.hidden = false;

    window.scrollTo({
   	top: 0,
	behavior: "smooth"
    });

}


/* ============================================================
   CONFIRMATION DE LA RÉINITIALISATION
============================================================ */

const boutonReinitialiser = document.getElementById(
    "boutonReinitialiser"
);

const modaleReinitialisation = document.getElementById(
    "modaleReinitialisation"
);

const boutonAnnulerReinitialisation = document.getElementById(
    "boutonAnnulerReinitialisation"
);

const boutonConfirmerReinitialisation = document.getElementById(
    "boutonConfirmerReinitialisation"
);


boutonReinitialiser.addEventListener("click", () => {

    modaleReinitialisation.hidden = false;

});


boutonAnnulerReinitialisation.addEventListener("click", () => {

    modaleReinitialisation.hidden = true;

});


boutonConfirmerReinitialisation.addEventListener("click", () => {

    reinitialiserFormulaire();

    modaleReinitialisation.hidden = true;

});