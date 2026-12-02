
/* ============================================================
   RÉINITIALISATION DU FORMULAIRE
============================================================ */

function reinitialiserFormulaire() {

    /* --------------------------------------------------------
       EFFACER LES CHAMPS
    -------------------------------------------------------- */

    const champs = sectionFormulaire.querySelectorAll(
        "input, select, textarea"
    );

    champs.forEach(champ => {

        if (champ.type === "radio" || champ.type === "checkbox") {

            champ.checked = false;

        } else if (champ.tagName === "SELECT") {

            champ.selectedIndex = 0;

        } else if (champ._flatpickr) {

            champ._flatpickr.clear();

        } else {

            champ.value = "";

        }

    });


    /* --------------------------------------------------------
       RÉINITIALISER LES FICHES DE MUTATION
    -------------------------------------------------------- */

    listeEtablissements.replaceChildren();

    prochainIdChoix = 1;

    idBlocOuvert = null;

    prioritesChamps = [];

    // RECRÉER LA PREMIÈRE FICHE

    ajouterBlocChoix();

    synchroniserPrioritesChamps();


    /* --------------------------------------------------------
       EFFACER LA SIGNATURE
    -------------------------------------------------------- */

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


    // EFFACER LE FICHIER DE SIGNATURE IMPORTÉ

    const fichierSignature = document.getElementById(
        "fichierSignature"
    );

    if (fichierSignature) {
        fichierSignature.value = "";
    }


    /* --------------------------------------------------------
       EFFACER LES RÉSUMÉS
    -------------------------------------------------------- */

    resumeDemande.replaceChildren();

    const lettresApplicables = document.getElementById(
        "lettresApplicables"
    );

    if (lettresApplicables) {
        lettresApplicables.replaceChildren();
    }


    /* --------------------------------------------------------
       RÉINITIALISER LE PARCOURS
    -------------------------------------------------------- */

    construireParcours();

    etapeActuelle = 0;

    Object.values(toutesLesEtapes).forEach(etape => {

        if (etape) {
            etape.hidden = true;
        }

    });


    /* --------------------------------------------------------
       RÉINITIALISER LA PROGRESSION
    -------------------------------------------------------- */

    numeroEtape.textContent = "ÉTAPE 1";

    compteurEtapes.textContent =
        `1 sur ${etapesActives.length}`;

    progression.style.width = "0%";

    barreProgression.setAttribute(
        "aria-valuemax",
        etapesActives.length
    );

    barreProgression.setAttribute(
        "aria-valuemin",
        1
    );

    barreProgression.setAttribute(
        "aria-valuenow",
        1
    );


    /* --------------------------------------------------------
       MASQUER LES BOUTONS DE NAVIGATION
    -------------------------------------------------------- */

    boutonPrecedent.hidden = true;

    boutonContinuer.hidden = true;


    /* --------------------------------------------------------
       REVENIR À LA PRÉSENTATION
    -------------------------------------------------------- */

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


/* ------------------------------------------------------------
   OUVRIR LA MODALE
------------------------------------------------------------ */

boutonReinitialiser.addEventListener("click", () => {

    modaleReinitialisation.hidden = false;

});


/* ------------------------------------------------------------
   ANNULER LA RÉINITIALISATION
------------------------------------------------------------ */

boutonAnnulerReinitialisation.addEventListener("click", () => {

    modaleReinitialisation.hidden = true;

});


/* ------------------------------------------------------------
   CONFIRMER LA RÉINITIALISATION
------------------------------------------------------------ */

boutonConfirmerReinitialisation.addEventListener("click", () => {

    reinitialiserFormulaire();

    modaleReinitialisation.hidden = true;

});
