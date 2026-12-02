/* ============================================================
   COORDONNÉES PERSONNELLES PARTAGÉES
   Catégorie : TRAITEMENT DIFFÉRÉ
============================================================ */

(() => {

    const CLE_COORDONNEES = "CONGE_SANS_SOLDE_coordonneesPartagees_v1";

    const CLE_DATE_COORDONNEES = "CONGE_SANS_SOLDE_dateCoordonnees_v1";

    const DELAI_EXPIRATION = 14 * 24 * 60 * 60 * 1000;

    const CHAMPS_COORDONNEES = [
	"prenom",
	"nom",
	"matricule",
	"adresse",
	"ville",
	"codePostal"
    ];

    const caseRecuperation = document.getElementById(
	"recupererCoordonnees"
    );

    let valeursRecuperees = {};

    let recuperationEnCours = false;


    /* ============================================================
       LECTURE DES COORDONNÉES ENREGISTRÉES
    ============================================================ */

    function obtenirCoordonnees() {

        try {

            const donnees = localStorage.getItem(CLE_COORDONNEES);

            if (!donnees) {
                return {};
            }

            let dateEnregistrement = localStorage.getItem(CLE_DATE_COORDONNEES);

            if (!dateEnregistrement) {

                dateEnregistrement = Date.now();

                localStorage.setItem(
                    CLE_DATE_COORDONNEES,
                    dateEnregistrement
                );
            }

            if (Date.now() - Number(dateEnregistrement) >= DELAI_EXPIRATION) {

                localStorage.removeItem(CLE_COORDONNEES);
                localStorage.removeItem(CLE_DATE_COORDONNEES);

                return {};
            }

            return JSON.parse(donnees);

        } catch (erreur) {

            console.error(
                "Erreur lors de la lecture des coordonnées partagées :",
                erreur
            );

            return {};
        }
    }


    /* ============================================================
       ENREGISTREMENT D'UNE COORDONNÉE
    ============================================================ */

    function sauvegarderCoordonnee(champ) {

	if (recuperationEnCours) {
	    return;
	}

	const identifiant = CHAMPS_COORDONNEES.find(nom => {
	    return champ.name === nom || champ.id === nom;
	});

	if (!identifiant) {
	    return;
	}

 	const valeur = champ.value.trim();

	if (!valeur) {
	    return;
	}

  	const coordonnees = obtenirCoordonnees();

	coordonnees[identifiant] = valeur;

	try {
	    
	    localStorage.setItem(
		CLE_COORDONNEES,
		JSON.stringify(coordonnees)
	    );

	    localStorage.setItem(
		CLE_DATE_COORDONNEES,
		Date.now()
	    );

	    actualiserDisponibiliteRecuperation();

	} catch (erreur) {

	    console.error(
		"Erreur lors de l'enregistrement des coordonnées partagées :",
		erreur
	    );

	}

    }


    /* ============================================================
       VÉRIFICATION DES DONNÉES DISPONIBLES
    ============================================================ */

    function actualiserDisponibiliteRecuperation() {

	if (!caseRecuperation) {
	    return;
	}

	const coordonnees = obtenirCoordonnees();

	const donneesDisponibles = CHAMPS_COORDONNEES.some(nom => {
	    return Boolean(coordonnees[nom]);
	});

	caseRecuperation.disabled = !donneesDisponibles;
    }


    /* ============================================================
       RÉCUPÉRATION DES COORDONNÉES
    ============================================================ */

    function recupererCoordonnees() {

    	const coordonnees = obtenirCoordonnees();

    	recuperationEnCours = true;

    	try {

            CHAMPS_COORDONNEES.forEach(nom => {

            	const champ =
                    document.querySelector(`[name="${nom}"]`) ||
                    document.getElementById(nom);

            	if (!champ) {
                    return;
            	}

            	if (champ.value.trim()) {
                    return;
            	}

            	if (coordonnees[nom]) {

                    champ.value = coordonnees[nom];

                    valeursRecuperees[nom] = coordonnees[nom];

                    champ.dispatchEvent(
                    	new Event("input", { bubbles: true })
                    );

                    champ.dispatchEvent(
                    	new Event("change", { bubbles: true })
                    );
            	}
            });

    	} finally {

            recuperationEnCours = false;
    	}
    }


    /* ============================================================
       ÉCOUTE DES MODIFICATIONS DES CHAMPS
    ============================================================ */

    document.addEventListener("input", evenement => {

	if (evenement.target.matches("input, textarea")) {
	    sauvegarderCoordonnee(evenement.target);
	}
    });

    document.addEventListener("change", evenement => {
	
	if (evenement.target.matches("input, textarea")) {
	    sauvegarderCoordonnee(evenement.target);
	}
    });


    /* ============================================================
   	EFFACEMENT DES COORDONNÉES RÉCUPÉRÉES
    ============================================================ */

    function effacerCoordonneesRecuperees() {

	CHAMPS_COORDONNEES.forEach(nom => {

	    const champ =
		document.querySelector(`[name="${nom}"]`) ||
		document.getElementById(nom);

	    if (!champ || valeursRecuperees[nom] === undefined) {
		return;
	    }


	    if (champ.value === valeursRecuperees[nom]) {

	 	champ.value = "";

		champ.dispatchEvent(
		    new Event("input", { bubbles: true })
		);

		champ.dispatchEvent(
		    new Event("change", { bubbles: true })
		);
	    }
	});

	valeursRecuperees = {};

    }


    /* ============================================================
       CASE DE RÉCUPÉRATION
    ============================================================ */

    if (caseRecuperation) {

	caseRecuperation.addEventListener("change", () => {

	    if (caseRecuperation.checked) {
		recupererCoordonnees();
	    } else {
		effacerCoordonneesRecuperees();
	    }
	});
    }


    /* ============================================================
       INITIALISATION
    ============================================================ */

    actualiserDisponibiliteRecuperation();

})();