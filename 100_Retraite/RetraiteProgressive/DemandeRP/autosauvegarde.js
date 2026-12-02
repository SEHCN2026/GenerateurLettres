
/* ============================================================
   AUTOSAUVEGARDE DU FORMULAIRE
============================================================ */

(() => {

    const CLE_BROUILLON = "generateurLettres_retraite_progressive_v1";
    const DELAI_SAUVEGARDE = 500;

    const formulaire = document.getElementById("sectionFormulaire");
    const statutAutosauvegarde = document.getElementById("statutAutosauvegarde");

    const fenetreBrouillon = document.getElementById("fenetreBrouillon");
    const fenetreNouvelleDemande = document.getElementById("fenetreNouvelleDemande");

    const boutonReprendreBrouillon = document.getElementById("boutonReprendreBrouillon");
    const boutonNouvelleDemande = document.getElementById("boutonNouvelleDemande");
    const boutonAnnulerNouvelleDemande = document.getElementById("boutonAnnulerNouvelleDemande");
    const boutonConfirmerNouvelleDemande = document.getElementById("boutonConfirmerNouvelleDemande");

    const fenetreTerminerDemande = document.getElementById("fenetreTerminerDemande");

    const boutonTerminerDemande = document.getElementById("boutonTerminerDemande");
    const boutonAnnulerTerminerDemande = document.getElementById("boutonAnnulerTerminerDemande");
    const boutonConfirmerTerminerDemande = document.getElementById("boutonConfirmerTerminerDemande");

    let minuterieSauvegarde = null;
    let restaurationEnCours = false;
    let demandeTerminee = false;


    /* ============================================================
       COLLECTE DES DONNÉES
    ============================================================ */

    function obtenirDonneesFormulaire() {

        const donnees = {};

        formulaire.querySelectorAll("input, select, textarea").forEach(champ => {

            if (!champ.name && !champ.id) {
                return;
            }

	    let identifiant;

            if (champ.type === "radio") {

		identifiant = champ.name;

                if (champ.checked) {
                    donnees[identifiant] = champ.value;
                }

            } else if (champ.type === "checkbox") {

		identifiant = champ.id || champ.name;
                donnees[identifiant] = champ.checked;

            } else {

		identifiant = champ.id || champ.name;
                donnees[identifiant] = champ.value;

            }

        });

        return donnees;
    }


    /* ============================================================
       SAUVEGARDE DU BROUILLON
    ============================================================ */

    function sauvegarderBrouillon() {

        if (restaurationEnCours || demandeTerminee || formulaire.hidden) {
            return;
        }

        const brouillon = {
            donnees: obtenirDonneesFormulaire(),
            etapeActuelle: etapeActuelle,
            signatureData: signatureData || null,
            signatureImportee: signatureImportee || false,
            dateSauvegarde: new Date().toISOString()
        };

        try {

            localStorage.setItem(
                CLE_BROUILLON,
                JSON.stringify(brouillon)
            );

            if (statutAutosauvegarde) {
                statutAutosauvegarde.textContent =
                    "Dernière sauvegarde : " +
                    new Date().toLocaleTimeString("fr-CA", {
                        hour: "2-digit",
                        minute: "2-digit"
                    });
            }

        } catch (erreur) {

            console.error("Erreur lors de l'autosauvegarde :", erreur);

            if (statutAutosauvegarde) {
                statutAutosauvegarde.textContent =
                    "La sauvegarde automatique a échoué.";
            }

        }
    }


    /* ============================================================
       PROGRAMMATION DE LA SAUVEGARDE
    ============================================================ */

    function programmerSauvegarde() {

        if (restaurationEnCours || demandeTerminee) {
            return;
        }

        if (statutAutosauvegarde) {
            statutAutosauvegarde.textContent = "Sauvegarde en cours...";
        }

        clearTimeout(minuterieSauvegarde);

        minuterieSauvegarde = setTimeout(() => {
            sauvegarderBrouillon();
        }, DELAI_SAUVEGARDE);
    }


    /* ============================================================
       SAUVEGARDE LORS DE LA NAVIGATION
    ============================================================ */

    window.sauvegarderProgression = function () {

	if (restaurationEnCours || demandeTerminee) {
	    return;
	}

	clearTimeout(minuterieSauvegarde);

    	sauvegarderBrouillon();

    };


    /* ============================================================
       RÉCUPÉRATION DU BROUILLON
    ============================================================ */

    function obtenirBrouillon() {

        try {

            const donnees = localStorage.getItem(CLE_BROUILLON);

            return donnees ? JSON.parse(donnees) : null;

        } catch (erreur) {

            console.error("Erreur lors de la lecture du brouillon :", erreur);

            localStorage.removeItem(CLE_BROUILLON);

            return null;

        }
    }


    /* ============================================================
       RESTAURATION DES CHAMPS
    ============================================================ */


    function restaurerChamps(donnees) {

        Object.entries(donnees).forEach(([identifiant, valeur]) => {

            /* Rechercher d'abord par ID */

            let champs = [];

            const champParId = document.getElementById(identifiant);

            if (champParId && formulaire.contains(champParId)) {

                champs = [champParId];

            } else {

                /* Sinon, rechercher par NAME */

                champs = Array.from(
                    formulaire.querySelectorAll(
                        `[name="${CSS.escape(identifiant)}"]`
                    )
                );

            }

            champs.forEach(champ => {

                if (champ.type === "radio") {

                    champ.checked = champ.value === valeur;

                } else if (champ.type === "checkbox") {

                    champ.checked = valeur;

                } else if (champ._flatpickr) {

                    /* Restaurer correctement les dates Flatpickr */

                    champ._flatpickr.setDate(valeur, false);

                } else {

                    champ.value = valeur;

                }

            });

        });

    }



    /* ============================================================
       RESTAURATION DE LA SIGNATURE
    ============================================================ */

    function restaurerSignature(brouillon) {

        if (!brouillon.signatureData) {
            return;
        }

        signatureData = brouillon.signatureData;
        signatureImportee = brouillon.signatureImportee || false;

        const image = new Image();

        image.onload = () => {

            const canvas = document.getElementById("zoneSignature");

            if (!canvas) {
                return;
            }

            const contexte = canvas.getContext("2d");

            contexte.clearRect(0, 0, canvas.width, canvas.height);
            contexte.drawImage(image, 0, 0, canvas.width, canvas.height);

        };

        image.src = brouillon.signatureData;
    }


    /* ============================================================
       REPRISE DU BROUILLON
    ============================================================ */

    function reprendreBrouillon() {

        const brouillon = obtenirBrouillon();

        if (!brouillon) {
            return;
        }

        restaurationEnCours = true;

        /* Afficher le formulaire */

        document.getElementById("sectionPresentation").hidden = true;
        formulaire.hidden = false;

	/* Restaurer les réponses nécessaires à la construction du parcours */

	restaurerChamps(brouillon.donnees || {});

	/* Reconstruire les étapes correspondant aux réponses */

	construireParcours();

	/* Restaurer une deuxième fois les champs après la construction */

	restaurerChamps(brouillon.donnees || {});

	/* Actualiser les champs conditionnels et le résumé */

	[
    	    "anneeScolaireOptionEDebut",
    	    "anneeScolaireOptionEFin",
    	    "anneeScolaireSuivanteDebut",
    	    "anneeScolaireSuivanteFin"
	].forEach(id => {

    	    const champ = document.getElementById(id);

    	    if (champ) {
        	champ.dispatchEvent(
            	    new Event("input", { bubbles: true })
        	);
    	    }

	});

	mettreAJourChampsDetails();
	mettreAJourVerification();

        /* Restaurer la position dans le formulaire */

        const derniereEtape = Number(brouillon.etapeActuelle) || 0;

        etapeActuelle = Math.min(
            Math.max(derniereEtape, 0),
            etapesActives.length - 1
        );

        afficherEtape();

        /* Restaurer la signature après l'initialisation du canvas */

        restaurerSignature(brouillon);

        fenetreBrouillon.hidden = true;

        restaurationEnCours = false;

        if (statutAutosauvegarde) {
            statutAutosauvegarde.textContent = "Brouillon récupéré.";
        }

    }


    /* ============================================================
       NOUVELLE DEMANDE
    ============================================================ */

    function afficherConfirmationNouvelleDemande() {

        fenetreBrouillon.hidden = true;
        fenetreNouvelleDemande.hidden = false;

    }


    function annulerNouvelleDemande() {

        fenetreNouvelleDemande.hidden = true;
        fenetreBrouillon.hidden = false;

    }


    function confirmerNouvelleDemande() {

	clearTimeout(minuterieSauvegarde);

        localStorage.removeItem(CLE_BROUILLON);

        fenetreNouvelleDemande.hidden = true;

        if (statutAutosauvegarde) {
            statutAutosauvegarde.textContent =
                "En attente de modifications";
        }

    }


    /* ============================================================
       TERMINER LA DEMANDE
    ============================================================ */

    function afficherConfirmationTerminerDemande() {

	fenetreTerminerDemande.hidden = false;
    }

    function annulerTerminerDemande() {
	fenetreTerminerDemande.hidden = true;
    }

    function confirmerTerminerDemande() {

	clearTimeout(minuterieSauvegarde);

	localStorage.removeItem(CLE_BROUILLON);

	fenetreTerminerDemande.hidden = true;

	reinitialiserFormulaire();

	if (statutAutosauvegarde) {
	    statutAutosauvegarde.textContent =
		"En attente de modifications";
	}

    }


    /* ============================================================
       ÉVÉNEMENTS
    ============================================================ */

    formulaire.addEventListener("input", programmerSauvegarde);
    formulaire.addEventListener("change", programmerSauvegarde);

    boutonReprendreBrouillon.addEventListener("click", reprendreBrouillon);

    boutonNouvelleDemande.addEventListener(
        "click",
        afficherConfirmationNouvelleDemande
    );

    boutonAnnulerNouvelleDemande.addEventListener(
        "click",
        annulerNouvelleDemande
    );

    boutonConfirmerNouvelleDemande.addEventListener(
        "click",
        confirmerNouvelleDemande
    );

    boutonTerminerDemande.addEventListener(
	"click",
	afficherConfirmationTerminerDemande
    );

    boutonAnnulerTerminerDemande.addEventListener(
	"click",
	annulerTerminerDemande
    );

    boutonConfirmerTerminerDemande.addEventListener(
	"click",
	confirmerTerminerDemande
    );


    /* ============================================================
       SUPPRESSION DU BROUILLON LORS DE LA RÉINITIALISATION
    ============================================================ */

    const reinitialiserFormulaireOriginal = window.reinitialiserFormulaire;

    if (typeof reinitialiserFormulaireOriginal === "function") {

        window.reinitialiserFormulaire = function () {

            localStorage.removeItem(CLE_BROUILLON);

            clearTimeout(minuterieSauvegarde);

            reinitialiserFormulaireOriginal();

            if (statutAutosauvegarde) {
                statutAutosauvegarde.textContent =
                    "En attente de modifications";
            }

        };

    }


    /* ============================================================
       VÉRIFICATION D'UN BROUILLON EXISTANT
    ============================================================ */

    const brouillonExistant = obtenirBrouillon();

    if (brouillonExistant && brouillonExistant.donnees) {

        fenetreBrouillon.hidden = false;

    }

})();
