/* ============================================================
   RECHERCHE DES MODÈLES DE LETTRES
============================================================ */


/* ============================================================
   1. DONNÉES DES DÉMARCHES
============================================================ */

const DEMARCHES_RECHERCHE = [

    {

	titre: "Demande de congé de maternité, de paternité ou d'adoption",
	categorie: "Droits parentaux",
	numeros: [
	    "001-A", "001-B", "002", "004", "005-A", "005-B", "006-A", "006-B", "007", "008"
	],
	motsCles: [
	    "grossesse", "maternité", "paternité",
            "adoption", "naissance", "RQAP",
            "contrat", "sans contrat", "congé"
	],
	lien: "000_DroitsParentaux/GrossesseMaternite/CongeMaternite/index.html"
    },

    {
        titre: "Maintien des droits pendant un retrait préventif",
        categorie: "Droits parentaux",
        numeros: ["021"],
        motsCles: [
            "retrait préventif", "assurances",
            "maintien des droits", "grossesse"
        ],
        lien: "000_DroitsParentaux/GrossesseMaternite/MaintienDroits/index.html"
    },

    {
        titre: "Congé de maladie pour risque d'interruption de grossesse",
        categorie: "Droits parentaux",
        numeros: ["022"],
        motsCles: [
            "maladie", "interruption de grossesse",
            "risque de grossesse", "grossesse"
        ],
        lien: "000_DroitsParentaux/GrossesseMaternite/CongeMaladie/index.html"
    },

    {
        titre: "Fractionnement du congé de maternité à l'hospitalisation de l'enfant",
        categorie: "Droits parentaux",
        numeros: ["016"],
        motsCles: [
            "fractionnement", "hospitalisation",
            "enfant", "maternité"
        ],
        lien: "000_DroitsParentaux/GrossesseMaternite/FractionnementConge/index.html"
    },

    {
        titre: "Demande de modification des données de participation au RREGOP",
        categorie: "Droits parentaux",
        numeros: ["104"],
        motsCles: [
            "RREGOP", "participation", "données",
            "modification", "retraite"
        ],
        lien: "000_DroitsParentaux/GrossesseMaternite/ModificationRREGOP/index.html"
    },

    {
        titre: "Demande de congé parental (prolongation)",
        categorie: "Droits parentaux",
        numeros: [
            "011", "012", "013", "015",
            "015-A", "018"
        ],
        motsCles: [
            "congé parental", "prolongation",
            "option B", "option C", "option D",
            "option E", "temps partiel",
            "changement d'option", "années suivantes"
        ],
        lien: "000_DroitsParentaux/CongeParental/Prolongations/index.html"
    },

    {
        titre: "Lettres d'avis pour le retour au travail",
        categorie: "Droits parentaux",
        numeros: ["019", "020"],
        motsCles: [
            "retour au travail", "préavis",
            "date prévue", "retour anticipé",
            "retour avant la date prévue"
        ],
        lien: "000_DroitsParentaux/CongeParental/RetourTravail/index.html"
    },

    {
        titre: "Demande de retraite progressive",
        categorie: "Retraite",
        numeros: [
            "101", "102", "105", "106",
            "109", "110"
        ],
        motsCles: [
            "retraite progressive", "RP",
            "en bloc", "répartie", "groupes",
            "années suivantes"
        ],
        lien: "100_Retraite/RetraiteProgressive/DemandeRP/index.html"
    },

    {
        titre: "Modification de retraite progressive",
        categorie: "Retraite",
        numeros: ["107", "108", "111"],
        motsCles: [
            "retraite progressive", "RP",
            "prolongation", "annulation",
            "changement", "modification"
        ],
        lien: "100_Retraite/RetraiteProgressive/ModificationRP/index.html"
    },

    {
        titre: "Demande de retraite",
        categorie: "Retraite",
        numeros: ["103"],
        motsCles: [
            "démission", "fins de retraite",
            "départ à la retraite"
        ],
        lien: "100_Retraite/DemandeRetraite/DemissionRetraite/index.html"
    },

    {
        titre: "Lettre de démission",
        categorie: "Démission",
        numeros: ["201"],
        motsCles: [
            "démission", "quitter son emploi",
            "fin d'emploi"
        ],
        lien: "200_Demission/Demission/Demission/index.html"
    },

    {
        titre: "Demande de mutation",
        categorie: "Affectation et mutation",
        numeros: ["301"],
        motsCles: [
            "mutation", "mutation volontaire",
            "changement de champ"
        ],
        lien: "300_AffectationMutation/DemandeMutation/Mutation/index.html"
    },

    {
        titre: "Demande d'inscription dans un autre champ",
        categorie: "Affectation et mutation",
        numeros: ["302"],
        motsCles: [
            "inscription", "autre champ",
            "liste de priorité", "liste de priorite"
        ],
        lien: "300_AffectationMutation/InscriptionChamp/Inscription/index.html"
    },

    {
        titre: "Demande de congé à traitement différé",
        categorie: "Traitement différé",
        numeros: ["401"],
        motsCles: [
            "traitement différé", "congé différé",
            "CST", "demande de congé"
        ],
        lien: "400_TraitementDiffere/CongeTraitementDiffere/Demande/index.html"
    },

    {
        titre: "Annulation d'un congé à traitement différé",
        categorie: "Traitement différé",
        numeros: ["402"],
        motsCles: [
            "traitement différé", "congé différé",
            "annulation", "CST"
        ],
        lien: "400_TraitementDiffere/CongeTraitementDiffere/Annulation/index.html"
    },

    {
        titre: "Demande de congé sans solde",
        categorie: "Congé sans solde",
        numeros: ["501"],
        motsCles: [
            "congé sans solde", "congé sans traitement",
            "CST", "première année"
        ],
        lien: "500_SansSolde/CongeSansSolde/Demande/index.html"
    },

    {
        titre: "Renouvellement d'un congé sans solde",
        categorie: "Congé sans solde",
        numeros: ["502"],
        motsCles: [
            "congé sans solde", "congé sans traitement",
            "renouvellement", "prolongation", "CST"
        ],
        lien: "500_SansSolde/CongeSansSolde/Renouvellement/index.html"
    },

    {
        titre: "Annulation d'un congé sans solde",
        categorie: "Congé sans solde",
        numeros: ["510"],
        motsCles: [
            "congé sans solde", "congé sans traitement",
            "annulation", "CST"
        ],
        lien: "500_SansSolde/CongeSansSolde/Annulation/index.html"
    },

    {
        titre: "Avis de retour d'un congé sans solde",
        categorie: "Congé sans solde",
        numeros: ["504"],
        motsCles: [
            "congé sans solde", "congé sans traitement",
            "retour au travail", "avis de retour", "CST"
        ],
        lien: "500_SansSolde/CongeSansSolde/AvisRetour/index.html"
    }

];


/* ============================================================
   2. NORMALISATION DU TEXTE
============================================================ */

function normaliserRecherche(texte) {

    return texte
	.toString()
	.normalize("NFD")
	.replace(/[\u0300-\u036f]/g, "")
	.toLowerCase()
        .replace(/[’']/g, " ")
        .replace(/[^a-z0-9]+/g, " ")
	.trim();

}


/* ============================================================
   3. RECONNAÎTRE UN NUMÉRO DE MODÈLE
============================================================ */

function extraireNumerosRecherche(texte) {

    const correspondances = texte.toUpperCase().match(
	/\d{3}(?:-[AB])?/g
    );

    return correspondances || [];

}


/* ============================================================
   4. CRÉER LES RÉSULTATS DE RECHERCHE
============================================================ */

function rechercherDemarches(texte) {

    const recherche = normaliserRecherche(texte);

    if (!recherche) {
        return [];
    }

    // Une recherche composée uniquement de mots génériques
    // affiche toutes les démarches.
    const motsGeneriques = [
        "lettre", "lettres",
        "modele", "modeles",
        "numero", "numeros", "no"
    ];

    const mots = recherche.split(" ");

    const motsUtiles = mots.filter(mot =>
        !motsGeneriques.some(generique =>
	    generique.startsWith(mot)
	)
    );

    if (motsUtiles.length === 0) {
        return DEMARCHES_RECHERCHE;
    }

    // Reconnaître les numéros de modèles.
    const numerosRecherche = extraireNumerosRecherche(texte);

    return DEMARCHES_RECHERCHE.filter(demarche => {

        const correspondanceNumero = numerosRecherche.some(numero =>
            demarche.numeros.some(numeroModele =>
                numeroModele.toUpperCase() === numero
            )
        );

        if (correspondanceNumero) {
            return true;
        }

        const contenu = normaliserRecherche([
            demarche.titre,
            demarche.categorie,
            ...demarche.motsCles,
            ...demarche.numeros
        ].join(" "));

        return motsUtiles.every(mot => contenu.includes(mot));

    });

}



/* ============================================================
   5. CRÉER L'ESPACE DES RÉSULTATS
============================================================ */

function initialiserRechercheModeles() {

    const champRecherche = document.getElementById("rechercheModele");

    if (!champRecherche) {
	return;
    }

    const conteneurResultats = document.createElement("div");

    conteneurResultats.id = "resultatsRecherche";
    conteneurResultats.className = "resultats-recherche";
    conteneurResultats.setAttribute("aria-live", "polite");

    champRecherche.closest(".champ-recherche").insertAdjacentElement(
	"afterend",
	conteneurResultats
    );


    /* ========================================================
       5.1. AFFICHER LES RÉSULTATS
    ======================================================== */

    function afficherResultats() {

  	const texte = champRecherche.value.trim();

	conteneurResultats.innerHTML = "";

	if (!texte) {
	    conteneurResultats.style.display = "none";
	    return;
	}

	const resultats = rechercherDemarches(texte);

	conteneurResultats.style.display = "block";

	if (resultats.length === 0) {

	    conteneurResultats.innerHTML = `
		<p class="message-aucun-resultat">
		    Aucun résultat trouvé.
		    Essayez un numéro, un titre ou un autre mot-clé.
		</p>
	    `;

	    return;

	}

	const enteteResultats = document.createElement("p");

	enteteResultats.className = "entete-resultats";

	enteteResultats.textContent =
	    resultats.length === 1
		? "1 démarche trouvée"
		: `${resultats.length} démarches trouvées`;

	conteneurResultats.appendChild(enteteResultats);


	resultats.forEach(demarche => {

	    const lien = document.createElement("a");

	    lien.className = "resultat-recherche";
	    lien.href = demarche.lien;

	    const numeros = document.createElement("span");

	    numeros.className = "numeros-resultat";
	    numeros.textContent = demarche.numeros.join(" · ");

	    const contenu = document.createElement("span")

	    contenu.className = "contenu-resultat";

	    const titre = document.createElement("strong");

	    titre.textContent = demarche.titre;

	    const categorie = document.createElement("small");

	    categorie.textContent = demarche.categorie;

	    contenu.appendChild(titre);
	    contenu.appendChild(categorie);

	    const fleche = document.createElement("span");

	    fleche.className = "fleche-resultat";
 	    fleche.textContent = "→";

	    lien.appendChild(numeros);
	    lien.appendChild(contenu);
 	    lien.appendChild(fleche);

	    conteneurResultats.appendChild(lien);

	});

    }


    /* ========================================================
       5.2. ÉVÉNEMENTS
    ======================================================== */

    champRecherche.addEventListener("input", afficherResultats);

    champRecherche.addEventListener("keydown", evenement => {

	if (evenement.key === "Escape") {

	    champRecherche.value = "";
	    afficherResultats();

	}

    });

}


/* ============================================================
   6. STYLES DE LA RECHERCHE
============================================================ */

function ajouterStylesRecherche() {

    const styles = document.createElement("style");

    styles.textContent = `
	
	.resultats-recherche {
	    display: none;
	    width: 100%;
	    margin-top: 12px;
    	    border: 1px solid #dce3eb;
	    border-radius: 12px;
	    background: #ffffff;
	    overflow: hidden;
	    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
	}

	.entete-resultats {
	    margin: 0;
	    padding: 12px 16px;
	    color: #64748b;
	    font-size: 0.85rem;
	    font-weight: 600;
	    background: #f8fafc;
	    border-bottom: 1px solid #e2e8f0;
	}

	.resultat-recherche {
	    display: flex;
	    align-items: center;
	    gap: 14px;
	    padding: 15px 16px;
	    color: inherit;
	    text-decoration: none;
	    border-bottom: 1px solid #edf0f4;
	    transition: background 0.2s ease;
	}

	.resultat-recherche:last-child {
	    border-bottom: none;
	}

	.resultat-recherche:hover {
	    background: #f1f5f9;
	}

	.numeros-resultat {
	    flex-shrink: 0;
	    min-width: 65px;
	    color: #315b85;
	    font-size: 0.82rem;
	    font-weight: 700;
	}

	.contenu-resultat {
	    display: flex;
	    flex: 1;
	    flex-direction: column;
	    gap: 4px;
	    min-width: 0
	}

	.contenu-resultat strong {
	    color: #1e293b;
	    font-size: 0.95rem;
	    font-weight: 600;
	}

	.contenu-resultat small {
	    color: #64784b;
	    font-size: 0.8rem;
	}

	.fleche-resultat {
	    flex-shrink: 0;
	    color: #315b85;
	    font-size: 1.2rem;
	}

	.message-aucun-resultat {
	    margin: 0;
	    padding: 18px 16px;
	    color: #64748b;
	    font-size: 0.9rem;
	}

	@media (max-width: 600px) {

	    .resultat-recherche {
		gap: 9px;
		padding: 13px 12px;
	    }

	    .numeros-resultat {
		min-width: 55px;
		font-size: 0.75rem;
	    }

	    .contenu-resultat strong {
		font-size: 0.85rem;
	    }

	}

    `;

    document.head.appendChild(styles);

}


/* ============================================================
   7. INITIALISATION
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    ajouterStylesRecherche();
    initialiserRechercheModeles();

});