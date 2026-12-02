
/* ============================================================
   1. CONFIGURATION
============================================================ */

const MODE_DEVELOPPEMENT = false;

const URL_WORKER =
    "https://admin-generateur-lettres.xavier-37f.workers.dev";

/* ============================================================
   2. MODÈLES DISPONIBLES
============================================================ */

const MODELES_DISPONIBLES = {

    "000_DroitsParentaux": [
        {
            numero: "001-A",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/001-A.js"
        },
        {
            numero: "001-B",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/001-B.js"
        },
        {
            numero: "002",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/002.js"
        },
        {
            numero: "004",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/004.js"
        },
        {
            numero: "005-A",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/005-A.js"
        },
        {
            numero: "005-B",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/005-B.js"
        },
        {
            numero: "006-A",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/006-A.js"
        },
        {
            numero: "006-B",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/006-B.js"
        },
        {
            numero: "007",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/007.js"
        },
        {
            numero: "008",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaternite/Lettres/008.js"
        },
        {
            numero: "011",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/011.js"
        },
        {
            numero: "012",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/012.js"
        },
        {
            numero: "013",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/013.js"
        },
        {
            numero: "015",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/015.js"
        },
        {
            numero: "015-A",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/015-A.js"
        },
        {
            numero: "018",
            chemin: "../000_DroitsParentaux/CongeParental/Prolongations/Lettres/018.js"
        },
        {
            numero: "019",
            chemin: "../000_DroitsParentaux/CongeParental/RetourTravail/019.js"
        },
        {
            numero: "020",
            chemin: "../000_DroitsParentaux/CongeParental/RetourTravail/020.js"
        },
        {
            numero: "021",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/MaintienDroits/021.js"
        },
        {
            numero: "022",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/CongeMaladie/022.js"
        },
        {
            numero: "016",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/FractionnementConge/016.js"
        },
        {
            numero: "104",
            chemin: "../000_DroitsParentaux/GrossesseMaternite/ModificationRREGOP/104.js"
        }
    ],

    "100_Retraite": [
        {
            numero: "101",
            chemin: "../100_Retraite/RetraiteProgressive/DemandeRP/Lettres/101.js"
        },
        {
            numero: "102",
            chemin: "../100_Retraite/RetraiteProgressive/DemandeRP/Lettres/102.js"
        },
        {
            numero: "103",
            chemin: "../100_Retraite/DemandeRetraite/DemissionRetraite/103.js"
        },
        {
            numero: "105",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/105.js"
        },
        {
            numero: "106",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/106.js"
        },
        {
            numero: "107",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/107.js"
        },
        {
            numero: "108",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/108.js"
        },
        {
            numero: "109",
            chemin: "../100_Retraite/RetraiteProgressive/DemandeRP/Lettres/109.js"
        },
        {
            numero: "110",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/110.js"
        },
        {
            numero: "111",
            chemin: "../100_Retraite/RetraiteProgressive/ModificationRP/Lettres/111.js"
        }
    ],

    "200_Demission": [
        {
            numero: "201",
            chemin: "../200_Demission/Demission/Demission/201.js"
        }
    ],

    "300_AffectationMutation": [
        {
            numero: "302",
            chemin: "../300_AffectationMutation/InscriptionChamp/Inscription/302.js"
        }
    ],

    "400_TraitementDiffere": [
        {
            numero: "401",
            chemin: "../400_TraitementDiffere/CongeTraitementDiffere/Demande/401.js"
        },
        {
            numero: "402",
            chemin: "../400_TraitementDiffere/CongeTraitementDiffere/Annulation/402.js"
        }
    ],

    "500_SansSolde": [
        {
            numero: "501",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/501.js"
        },
        {
            numero: "502",
            chemin: "../500_SansSolde/CongeSansSolde/Renouvellement/502.js"
        },
        {
            numero: "503",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/503.js"
        },
        {
            numero: "504",
            chemin: "../500_SansSolde/CongeSansSolde/AvisRetour/504.js"
        },
        {
            numero: "505",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/505.js"
        },
        {
            numero: "506",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/506.js"
        },
        {
            numero: "507",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/507.js"
        },
        {
            numero: "508",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/508.js"
        },
        {
            numero: "509",
            chemin: "../500_SansSolde/CongeSansSolde/Demande/Lettres/509.js"
        },
        {
            numero: "510",
            chemin: "../500_SansSolde/CongeSansSolde/Annulation/510.js"
        }
    ]

};


/* ============================================================
   3. ÉLÉMENTS DU DOCUMENT
============================================================ */

const sectionConnexion =
    document.getElementById("sectionConnexion");

const sectionAdministration =
    document.getElementById("sectionAdministration");

const formulaireConnexion =
    document.getElementById("formulaireConnexion");

const motDePasse =
    document.getElementById("motDePasse");

const erreurConnexion =
    document.getElementById("erreurConnexion");

const boutonConnexion =
    document.getElementById("boutonConnexion");

const boutonDeconnexion =
    document.getElementById("boutonDeconnexion");

const onglets = document.querySelectorAll(".onglet");

const panneauxOnglets =
    document.querySelectorAll(".panneau-onglet");

/* ============================================================
   ÉLÉMENTS DE DISPONIBILITÉ DES DÉMARCHES
============================================================ */

const automatiqueMutation =
    document.getElementById("automatiqueMutation");

const commutateurMutation =
    document.getElementById("commutateurMutation");

const statutDisponibiliteMutation =
    document.getElementById("statutDisponibiliteMutation");

const parametresAutomatiquesMutation =
    document.getElementById("parametresAutomatiquesMutation");

const dateDebutMutation =
    document.getElementById("dateDebutMutation");

const dateFinMutation =
    document.getElementById("dateFinMutation");

const repetitionAnnuelleMutation =
    document.getElementById("repetitionAnnuelleMutation");

const automatiqueTraitementDiffere =
    document.getElementById("automatiqueTraitementDiffere");

const commutateurTraitementDiffere =
    document.getElementById("commutateurTraitementDiffere");

const statutDisponibiliteTraitementDiffere =
    document.getElementById("statutDisponibiliteTraitementDiffere");

const parametresAutomatiquesTraitementDiffere =
    document.getElementById("parametresAutomatiquesTraitementDiffere");

const dateDebutTraitementDiffere =
    document.getElementById("dateDebutTraitementDiffere");

const dateFinTraitementDiffere =
    document.getElementById("dateFinTraitementDiffere");

const repetitionAnnuelleTraitementDiffere =
    document.getElementById("repetitionAnnuelleTraitementDiffere");


const automatiqueCongeSansSolde =
    document.getElementById("automatiqueCongeSansSolde");

const commutateurCongeSansSolde =
    document.getElementById("commutateurCongeSansSolde");

const statutDisponibiliteCongeSansSolde =
    document.getElementById("statutDisponibiliteCongeSansSolde");

const parametresAutomatiquesCongeSansSolde =
    document.getElementById("parametresAutomatiquesCongeSansSolde");

const dateDebutCongeSansSolde =
    document.getElementById("dateDebutCongeSansSolde");

const dateFinCongeSansSolde =
    document.getElementById("dateFinCongeSansSolde");

const repetitionAnnuelleCongeSansSolde =
    document.getElementById("repetitionAnnuelleCongeSansSolde");


/* ============================================================
   4. ÉLÉMENTS DE SÉLECTION
============================================================ */

const categorieModele =
    document.getElementById("categorieModele");

const numeroModele =
    document.getElementById("numeroModele");

const messageSelectionModele =
    document.getElementById("messageSelectionModele");


/* ============================================================
   5. ÉLÉMENTS DE L'ÉDITEUR
============================================================ */

const editeurModele =
    document.getElementById("editeurModele");

const titreModeleEdite =
    document.getElementById("titreModeleEdite");

const badgeNumeroModele =
    document.getElementById("numeroModeleEdite");

const destinataireModele =
    document.getElementById("destinataireModele");

const objetModele =
    document.getElementById("objetModele");

const salutationModele =
    document.getElementById("salutationModele");

const listeParagraphes =
    document.getElementById("listeParagraphes");

const boutonAjouterParagraphe =
    document.getElementById("boutonAjouterParagraphe");

const formulePolitesse =
    document.getElementById("formulePolitesse");

const copieConforme =
    document.getElementById("copieConforme");

const boutonAnnulerModifications =
    document.getElementById("boutonAnnulerModifications");

const boutonEnregistrerModele =
    document.getElementById("boutonEnregistrerModele");

const boutonPrevisualiserModele =
    document.getElementById("boutonPrevisualiserModele");

const messageModele =
    document.getElementById("messageModele");


/* ============================================================
   6. ÉLÉMENTS DE LA MODALE
============================================================ */

const modaleConfirmation =
    document.getElementById("modaleConfirmation");

const titreModale =
    document.getElementById("titreModale");

const texteModale =
    document.getElementById("texteModale");

const erreurModale =
    document.getElementById("erreurModale");

const confirmationReussiteModale =
    document.getElementById("confirmationReussiteModale");

const texteReussiteModale =
    document.getElementById("texteReussiteModale");

const boutonAnnulerModale =
    document.getElementById("boutonAnnulerModale");

const boutonConfirmerModale =
    document.getElementById("boutonConfirmerModale");


/* ============================================================
   ÉLÉMENTS DE GESTION DU FORMULAIRE PDF
============================================================ */

const boutonConsulterMutation =
    document.getElementById("boutonConsulterMutation");

const boutonRemplacerMutation =
    document.getElementById("boutonRemplacerMutation");

const boutonSupprimerMutation =
    document.getElementById("boutonSupprimerMutation");

const fichierMutation =
    document.getElementById("fichierMutation");

const nomFichierMutation =
    document.getElementById("nomFichierMutation");

const statutFichierMutation =
    document.getElementById("statutFichierMutation");

const messageFichierMutation =
    document.getElementById("messageFichierMutation");

const apercuMutation =
    document.getElementById("apercuMutation");

const visualiseurMutation =
    document.getElementById("visualiseurMutation");

const boutonFermerApercuMutation =
    document.getElementById("boutonFermerApercuMutation");


/* ============================================================
   7. DONNÉES ET ÉTAT
============================================================ */

let modeleActuel = null;

let jetonSession = null;

let modeleOriginal = null;

let cheminModeleActuel = null;

let modificationsNonEnregistrees = false;

let actionModale = null;

/*
    Gestion locale du formulaire PDF de mutation.

    Le remplacement permanent sera activé avec le Worker.
*/

let modeSelectionMutation = null;

let fichierMutationEnAttente = null;

let urlApercuMutation = null;

/*
    Les fichiers déjà chargés sont conservés en mémoire.

    Cela évite de charger deux fois le même fichier et
    de provoquer une erreur de déclaration de constantes.
*/

const fichiersDejaCharges = new Map();

/*
    Empêche d'attacher plusieurs fois les mêmes événements
    aux champs permanents et aux champs d'édition.
*/

const champsAvecProtection = new WeakSet();

const etatProtectionVariables = new WeakMap();


/* ============================================================
   8. OUTILS
============================================================ */

function copierObjet(objet) {

    return JSON.parse(
        JSON.stringify(objet)
    );

}


function afficherMessage(
    element,
    message,
    type = ""
) {

    element.textContent = message;

    element.className = type
        ? `message-administration ${type}`
        : "message-administration";

}


function masquerMessage(element) {

    element.textContent = "";

    element.className = "";

}


function reinitialiserEditeur() {

    modeleActuel = null;

    modeleOriginal = null;

    cheminModeleActuel = null;

    modificationsNonEnregistrees = false;

    editeurModele.hidden = true;

    destinataireModele.value = "";

    listeParagraphes.replaceChildren();

    masquerMessage(messageModele);

}



/* ============================================================
   GESTION DU FORMULAIRE PDF DE MUTATION
============================================================ */

const NOM_PDF_MUTATION =
    "formulaire-mutation-volontaire.pdf";

const CHEMIN_PDF_MUTATION =
    "300_AffectationMutation/DemandeMutation/Mutation/formulaire-mutation-volontaire.pdf";


/* ============================================================
   COMMUNICATION AVEC LE WORKER — PDF DE MUTATION
============================================================ */
async function communiquerAvecWorkerPDF(methode, donnees = null, chemin = null) {

    if (!jetonSession) {
        throw new Error(
            "La session d'administration est expirée. Veuillez vous reconnecter."
        );
    }

    const options = {
        method: methode,
        headers: {
            "Authorization": `Bearer ${jetonSession}`,
            "Content-Type": "application/json"
        }
    };

    if (donnees !== null) {
        options.body = JSON.stringify(donnees);
    }

    const url = chemin
        ? `${URL_WORKER}/api/fichier?path=${encodeURIComponent(chemin)}`
        : `${URL_WORKER}/api/fichier`;

    const reponse = await fetch(url, options);

    let resultat;

    try {
        resultat = await reponse.json();
    } catch (erreur) {
        throw new Error(
            "Le Worker a retourné une réponse invalide."
        );
    }

    if (reponse.status === 401) {

        jetonSession = null;

        throw new Error(
            "La session d'administration est expirée. Veuillez vous reconnecter."
        );

    }

    if (!reponse.ok || !resultat.success) {
        throw new Error(
            resultat.message || "Une erreur est survenue avec le Worker."
        );
    }

    return resultat;
}


async function convertirPDFEnBase64(fichier) {

    const tableauOctets = new Uint8Array(
        await fichier.arrayBuffer()
    );

    let binaire = "";

    for (let i = 0; i < tableauOctets.length; i++) {
        binaire += String.fromCharCode(tableauOctets[i]);
    }

    return btoa(binaire);

}

function convertirTexteEnBase64(texte) {

    const octets = new TextEncoder().encode(texte);

    let binaire = "";

    for (let i = 0; i < octets.length; i++) {

	binaire += String.fromCharCode(octets[i]);

    }

    return btoa(binaire);

}

function genererSourceModele(modele) {

    const numero = String(modele.numero);

    const nomVariable = `lettre${numero}`;

    const objetJSON = JSON.stringify(modele, null, 4);

    return `/* ============================================================
   MODÈLE DE LETTRE : ${numero}
============================================================ */

const ${nomVariable} = ${objetJSON};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES[${JSON.stringify(numero)}] = ${nomVariable};
`;

}


/* ============================================================
   AFFICHER UN MESSAGE
============================================================ */

function afficherMessageMutation(message, type = "") {

    messageFichierMutation.textContent = message;

    messageFichierMutation.className = type
        ? `message ${type}`
        : "message";

}


/* ============================================================
   VALIDER LE FICHIER PDF
============================================================ */

async function validerFichierPDFMutation(fichier) {

    if (!fichier) {

        throw new Error(
            "Aucun fichier n'a été sélectionné."
        );

    }

    if (!fichier.name.toLowerCase().endsWith(".pdf")) {

        throw new Error(
            "Le fichier sélectionné doit être un PDF."
        );

    }

    if (fichier.size === 0) {

        throw new Error(
            "Le fichier sélectionné est vide."
        );

    }

    const donnees =
        await fichier.slice(0, 5).arrayBuffer();

    const signature =
        new TextDecoder().decode(donnees);

    if (signature !== "%PDF-") {

        throw new Error(
            "Le fichier sélectionné n'est pas un PDF valide."
        );

    }

    return true;

}


/* ============================================================
   AFFICHER LE PDF
============================================================ */

function afficherApercuPDFMutation(fichier) {

    if (urlApercuMutation) {

        URL.revokeObjectURL(urlApercuMutation);

        urlApercuMutation = null;

    }

    urlApercuMutation =
        URL.createObjectURL(fichier);

    visualiseurMutation.src =
        urlApercuMutation;

    apercuMutation.hidden = false;

    apercuMutation.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* ============================================================
   FERMER L'APERÇU
============================================================ */

function fermerApercuPDFMutation() {

    apercuMutation.hidden = true;

    visualiseurMutation.removeAttribute("src");

    if (urlApercuMutation) {

        URL.revokeObjectURL(urlApercuMutation);

        urlApercuMutation = null;

    }

}


/* ============================================================
   CONSULTER LE PDF PUBLIÉ
============================================================ */

async function consulterPDFMutation() {

    try {

        afficherMessageMutation(
            "Chargement du formulaire officiel...",
            ""
        );

        const cheminPDF =
            "../300_AffectationMutation/DemandeMutation/Mutation/formulaire-mutation-volontaire.pdf";

        const reponse = await fetch(cheminPDF);

        if (!reponse.ok) {

            throw new Error(
                "Impossible de charger le formulaire officiel de mutation."
            );

        }

        const donneesPDF =
            await reponse.blob();

        const fichierPDF = new File(
            [donneesPDF],
            NOM_PDF_MUTATION,
            {
                type: "application/pdf"
            }
        );

        afficherApercuPDFMutation(fichierPDF);

        nomFichierMutation.textContent =
            NOM_PDF_MUTATION;

        statutFichierMutation.textContent =
            "Formulaire officiel publié";

        afficherMessageMutation(
            "Le formulaire officiel actuellement publié est affiché.",
            "succes"
        );

    } catch (erreur) {

        afficherMessageMutation(
            erreur.message,
            "erreur"
        );

    }

}


/* ============================================================
   SÉLECTIONNER UN PDF POUR REMPLACEMENT
============================================================ */

function remplacerPDFMutation() {

    modeSelectionMutation = "remplacement";

    fichierMutation.click();

}


/* ============================================================
   TRAITER LE FICHIER SÉLECTIONNÉ
============================================================ */

async function traiterFichierMutation() {

    const fichier = fichierMutation.files[0];

    if (!fichier) {
        return;
    }

    try {

        await validerFichierPDFMutation(fichier);

        if (modeSelectionMutation === "remplacement") {

            fichierMutationEnAttente = fichier;

            ouvrirModale(
                "Confirmer le remplacement du formulaire",
                "Le nouveau PDF sera envoyé directement dans GitHub et remplacera le formulaire actuellement utilisé par la démarche.",
                confirmerRemplacementPDFMutation,
                "Remplacer le PDF"
            );

        }

    } catch (erreur) {

        afficherMessageMutation(
            erreur.message,
            "erreur"
        );

    } finally {

        fichierMutation.value = "";

        modeSelectionMutation = null;

    }

}


/* ============================================================
   CONFIRMER LE REMPLACEMENT DU PDF
============================================================ */

async function confirmerRemplacementPDFMutation() {

    if (!fichierMutationEnAttente) {
        throw new Error("Aucun fichier PDF n'a été sélectionné.");
    }

    afficherMessageMutation(
        "Remplacement du formulaire dans GitHub...",
        ""
    );

    const contenuBase64 = await convertirPDFEnBase64(
        fichierMutationEnAttente
    );

    await communiquerAvecWorkerPDF("POST", {
        path: CHEMIN_PDF_MUTATION,
        contentBase64: contenuBase64,
        message: "Remplacement du formulaire PDF de mutation"
    });

    fichierMutationEnAttente = null;

    if (urlApercuMutation) {
        URL.revokeObjectURL(urlApercuMutation);
        urlApercuMutation = null;
    }

    fermerModale();

    afficherMessageMutation(
        "Le formulaire PDF de mutation a été remplacé avec succès dans GitHub.",
        "succes"
    );

}


/* ============================================================
   SUPPRIMER LE PDF
============================================================ */

function supprimerPDFMutation() {

    ouvrirModale(
        "Supprimer le formulaire PDF",
        "Voulez-vous vraiment supprimer le formulaire PDF de mutation? Cette action supprimera définitivement le fichier du dépôt GitHub.",
        confirmerSuppressionPDFMutation,
        "Supprimer"
    );

}


/* ============================================================
   CONFIRMER LA SUPPRESSION DU PDF
============================================================ */

async function confirmerSuppressionPDFMutation() {

    afficherMessageMutation(
        "Suppression du formulaire dans GitHub...",
        ""
    );

    await communiquerAvecWorkerPDF(
        "DELETE",
        {
            path: CHEMIN_PDF_MUTATION,
            message: "Suppression du formulaire officiel de mutation"
        }
    );

    fichierMutationEnAttente = null;

    fermerApercuPDFMutation();

    nomFichierMutation.textContent =
        "Aucun fichier";

    statutFichierMutation.textContent =
        "Formulaire supprimé";

    fermerModale();

    afficherMessageMutation(
        "Le formulaire a été supprimé du dépôt GitHub.",
        "succes"
    );

}


/* ============================================================
   INITIALISER LA GESTION DU PDF
============================================================ */

function initialiserGestionPDFMutation() {

    if (
        !boutonConsulterMutation ||
        !boutonRemplacerMutation ||
        !boutonSupprimerMutation ||
        !fichierMutation
    ) {

        console.error(
            "Les éléments HTML de gestion du formulaire PDF sont incomplets."
        );

        return;

    }

    boutonConsulterMutation.addEventListener(
        "click",
        consulterPDFMutation
    );

    boutonRemplacerMutation.addEventListener(
        "click",
        remplacerPDFMutation
    );

    boutonSupprimerMutation.addEventListener(
        "click",
        supprimerPDFMutation
    );

    fichierMutation.addEventListener(
        "change",
        traiterFichierMutation
    );

    boutonFermerApercuMutation.addEventListener(
        "click",
        fermerApercuPDFMutation
    );

    statutFichierMutation.textContent =
        "Formulaire officiel disponible.";

}





/* ============================================================
   DISPONIBILITÉ DES DÉMARCHES
============================================================ */

const CLE_DISPONIBILITES =
    "generateurLettres_disponibilites_v1";


/* ============================================================
   LIRE LES DISPONIBILITÉS ENREGISTRÉES
============================================================ */

function lireDisponibilitesEnregistrees() {

    try {

        const donnees =
            localStorage.getItem(CLE_DISPONIBILITES);

        return donnees ? JSON.parse(donnees) : {};

    } catch (erreur) {

        console.error(
            "Impossible de lire les disponibilités.",
            erreur
        );

        return {};

    }

}


/* ============================================================
   ENREGISTRER UNE DISPONIBILITÉ
============================================================ */

function sauvegarderDisponibilite(cle, active, configuration) {

    try {

        const disponibilites =
            lireDisponibilitesEnregistrees();

        disponibilites[cle] = {

            active: active,

            automatique: configuration.automatique.checked,

            dateDebut: configuration.dateDebut.value,

            dateFin: configuration.dateFin.value,

            repetitionAnnuelle:
                configuration.repetitionAnnuelle.checked

        };

        localStorage.setItem(
            CLE_DISPONIBILITES,
            JSON.stringify(disponibilites)
        );

    } catch (erreur) {

        console.error(
            "Impossible d'enregistrer la disponibilité.",
            erreur
        );

    }

}


/* ============================================================
   CRÉER LA CONFIGURATION D'UNE DISPONIBILITÉ
============================================================ */

function creerConfigurationDisponibilite(
    cle,
    automatique,
    commutateur,
    statut,
    parametres,
    dateDebut,
    dateFin,
    repetitionAnnuelle
) {

    return {
        cle,
        automatique,
        commutateur,
        statut,
        parametres,
        dateDebut,
        dateFin,
        repetitionAnnuelle
    };

}


const disponibilitesDemarches = {

    mutation: creerConfigurationDisponibilite(
        "mutation",
        automatiqueMutation,
        commutateurMutation,
        statutDisponibiliteMutation,
        parametresAutomatiquesMutation,
        dateDebutMutation,
        dateFinMutation,
        repetitionAnnuelleMutation
    ),

    traitementDiffere: creerConfigurationDisponibilite(
        "traitementDiffere",
        automatiqueTraitementDiffere,
        commutateurTraitementDiffere,
        statutDisponibiliteTraitementDiffere,
        parametresAutomatiquesTraitementDiffere,
        dateDebutTraitementDiffere,
        dateFinTraitementDiffere,
        repetitionAnnuelleTraitementDiffere
    ),

    congeSansSolde: creerConfigurationDisponibilite(
        "congeSansSolde",
        automatiqueCongeSansSolde,
        commutateurCongeSansSolde,
        statutDisponibiliteCongeSansSolde,
        parametresAutomatiquesCongeSansSolde,
        dateDebutCongeSansSolde,
        dateFinCongeSansSolde,
        repetitionAnnuelleCongeSansSolde
    )

};


/* ============================================================
   MODIFIER L'ÉTAT DU COMMUTATEUR
============================================================ */

function definirDisponibilite(configuration, active) {

    configuration.commutateur.classList.toggle(
        "actif",
        active
    );

    configuration.commutateur.setAttribute(
        "aria-checked",
        active ? "true" : "false"
    );

    configuration.statut.textContent =
        active ? "Activée" : "Désactivée";

    configuration.statut.classList.toggle(
        "inactif",
        !active
    );

    sauvegarderDisponibilite(
        configuration.cle,
        active,
	configuration
    );

}


/* ============================================================
   CALCULER LA DISPONIBILITÉ AUTOMATIQUE
============================================================ */

function calculerDisponibiliteAutomatique(configuration) {

    const debut = configuration.dateDebut.value;
    const fin = configuration.dateFin.value;

    if (!debut || !fin) {
        return null;
    }


    if (
        debut > fin &&
        !configuration.repetitionAnnuelle.checked
    ) {
        return null;
    }


    const maintenant = new Date();

    const dateAujourdhui = new Date(
        maintenant.getFullYear(),
        maintenant.getMonth(),
        maintenant.getDate()
    );


    /* PÉRIODE SANS RÉPÉTITION ANNUELLE */

    if (!configuration.repetitionAnnuelle.checked) {

        const dateDebut = new Date(
            debut + "T00:00:00"
        );

        const dateFin = new Date(
            fin + "T00:00:00"
        );

        return (
            dateAujourdhui >= dateDebut &&
            dateAujourdhui <= dateFin
        );

    }


    /* PÉRIODE AVEC RÉPÉTITION ANNUELLE */

    const moisJourAujourdhui =
        String(maintenant.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(maintenant.getDate()).padStart(2, "0");

    const moisJourDebut = debut.slice(5);
    const moisJourFin = fin.slice(5);


    if (moisJourDebut <= moisJourFin) {

        return (
            moisJourAujourdhui >= moisJourDebut &&
            moisJourAujourdhui <= moisJourFin
        );

    }


    /* PÉRIODE QUI TRAVERSE LE 31 DÉCEMBRE */

    return (
        moisJourAujourdhui >= moisJourDebut ||
        moisJourAujourdhui <= moisJourFin
    );

}


/* ============================================================
   ACTUALISER UNE DISPONIBILITÉ
============================================================ */

function actualiserDisponibilite(configuration) {

    const modeAutomatique =
        configuration.automatique.checked;


    configuration.parametres.hidden =
        !modeAutomatique;


    /* MODE AUTOMATIQUE */

    if (modeAutomatique) {

        configuration.commutateur.disabled = true;

        const disponibilite =
            calculerDisponibiliteAutomatique(configuration);


        if (disponibilite === null) {

            configuration.statut.textContent =
                "À configurer";

            configuration.statut.classList.add(
                "inactif"
            );

            configuration.commutateur.classList.remove(
                "actif"
            );

            configuration.commutateur.setAttribute(
                "aria-checked",
                "false"
            );

            sauvegarderDisponibilite(
                configuration.cle,
                false,
		configuration
            );

            return;

        }


        definirDisponibilite(
            configuration,
            disponibilite
        );

        return;

    }


    /* MODE MANUEL */

    configuration.commutateur.disabled = false;

    definirDisponibilite(
        configuration,
        configuration.commutateur.getAttribute("aria-checked") === "true"
    );

}


/* ============================================================
   CHANGER MANUELLEMENT UNE DISPONIBILITÉ
============================================================ */

function basculerDisponibilite(configuration) {

    if (configuration.automatique.checked) {
        return;
    }


    const disponibiliteActuelle =
        configuration.commutateur.getAttribute("aria-checked") === "true";


    definirDisponibilite(
        configuration,
        !disponibiliteActuelle
    );

}


/* ============================================================
   INITIALISER UNE DISPONIBILITÉ
============================================================ */

function initialiserDisponibilite(configuration) {

    const elementsRequis = [
        configuration.automatique,
        configuration.commutateur,
        configuration.statut,
        configuration.parametres,
        configuration.dateDebut,
        configuration.dateFin,
        configuration.repetitionAnnuelle
    ];


    if (elementsRequis.some(element => !element)) {

        console.error(
            "Les éléments HTML d'une disponibilité sont incomplets."
        );

        return;

    }


    // Restaurer les paramètres précédemment enregistrés.

    const disponibilitesEnregistrees =
        lireDisponibilitesEnregistrees();

    const disponibiliteEnregistree =
        disponibilitesEnregistrees[configuration.cle];

    if (disponibiliteEnregistree) {

        if (
            typeof disponibiliteEnregistree.automatique === "boolean"
        ) {

            configuration.automatique.checked =
                disponibiliteEnregistree.automatique;

        }

        if (typeof disponibiliteEnregistree.dateDebut === "string") {

            configuration.dateDebut.value =
                disponibiliteEnregistree.dateDebut;

        }

        if (typeof disponibiliteEnregistree.dateFin === "string") {

            configuration.dateFin.value =
                disponibiliteEnregistree.dateFin;

        }

        if (
            typeof disponibiliteEnregistree.repetitionAnnuelle === "boolean"
        ) {

            configuration.repetitionAnnuelle.checked =
                disponibiliteEnregistree.repetitionAnnuelle;

        }

        if (
            !configuration.automatique.checked &&
            typeof disponibiliteEnregistree.active === "boolean"
        ) {

            configuration.commutateur.setAttribute(
                "aria-checked",
                disponibiliteEnregistree.active ? "true" : "false"
            );

        }

    }


    configuration.automatique.addEventListener(
        "change",
        function() {

            if (!configuration.automatique.checked) {

                definirDisponibilite(
                    configuration,
                    false
                );

            }

            actualiserDisponibilite(configuration);

        }
    );


    configuration.commutateur.addEventListener(
        "click",
        function() {
            basculerDisponibilite(configuration);
        }
    );


    configuration.dateDebut.addEventListener(
        "change",
        function() {
            actualiserDisponibilite(configuration);
        }
    );


    configuration.dateFin.addEventListener(
        "change",
        function() {
            actualiserDisponibilite(configuration);
        }
    );


    configuration.repetitionAnnuelle.addEventListener(
        "change",
        function() {
            actualiserDisponibilite(configuration);
        }
    );


    // Actualiser l'affichage selon le mode sélectionné.

    actualiserDisponibilite(configuration);

}


/* ============================================================
   INITIALISER TOUTES LES DISPONIBILITÉS
============================================================ */

function initialiserDisponibilites() {

    Object.values(disponibilitesDemarches).forEach(
        initialiserDisponibilite
    );

}




/* ============================================================
   PROTECTION DES VARIABLES ENTRE ACCOLADES
============================================================ */

function extraireVariables(texte) {

    return [
        ...texte.matchAll(/\{\{[^{}]+\}\}/g)
    ].map(
        variable => variable[0]
    );

}


function variablesIdentiques(texte, variablesAttendues) {

    const variablesActuelles =
        extraireVariables(texte);

    return JSON.stringify(variablesActuelles) ===
        JSON.stringify(variablesAttendues);

}


function protegerVariables(champ, texteOriginal) {

    const variablesAttendues =
        extraireVariables(texteOriginal);

    /*
        On conserve la dernière valeur valide du champ.
    */

    etatProtectionVariables.set(champ, {
        variables: variablesAttendues,
        derniereValeurValide: champ.value
    });


    /*
        Les événements ne sont attachés qu'une seule fois.
    */

    if (champsAvecProtection.has(champ)) {
        return;
    }

    champsAvecProtection.add(champ);


    /*
        Empêcher une modification directe d'une variable.
    */

    champ.addEventListener(
        "beforeinput",
        function(evenement) {

            const debut = champ.selectionStart;
            const fin = champ.selectionEnd;

            let debutModification = debut;
            let finModification = fin;


            /*
                Lors d'une suppression sans sélection,
                on détermine le caractère visé.
            */

            if (debut === fin) {

                if (
                    evenement.inputType ===
                    "deleteContentBackward"
                ) {

                    debutModification =
                        Math.max(0, debut - 1);

                }

                else if (
                    evenement.inputType ===
                    "deleteContentForward"
                ) {

                    finModification =
                        Math.min(
                            champ.value.length,
                            fin + 1
                        );

                }

            }


            const variables = [
                ...champ.value.matchAll(
                    /\{\{[^{}]+\}\}/g
                )
            ];


            for (const variable of variables) {

                const debutVariable = variable.index;

                const finVariable =
                    debutVariable + variable[0].length;


                const chevauchement =
                    debutModification < finVariable &&
                    finModification > debutVariable;


                const insertionDansVariable =
                    debutModification === finModification &&
                    debutModification > debutVariable &&
                    debutModification < finVariable;


                if (
                    chevauchement ||
                    insertionDansVariable
                ) {

                    evenement.preventDefault();

                    return;

                }

            }

        }
    );


    /*
        Vérification de sécurité après chaque modification.

        Si une variable est supprimée, modifiée ou ajoutée,
        le champ revient à sa dernière valeur valide.
    */

    champ.addEventListener(
        "input",
        function() {

            const etat =
                etatProtectionVariables.get(champ);

            if (!etat) {
                return;
            }


            if (
                !variablesIdentiques(
                    champ.value,
                    etat.variables
                )
            ) {

                const position =
                    champ.selectionStart;

                champ.value =
                    etat.derniereValeurValide;

                champ.setSelectionRange(
                    Math.min(
                        position,
                        champ.value.length
                    ),
                    Math.min(
                        position,
                        champ.value.length
                    )
                );

                return;

            }


            etat.derniereValeurValide =
                champ.value;

        }
    );

}


/* ============================================================
   9. MODE DÉVELOPPEMENT
============================================================ */

function initialiserAdministration() {

    if (MODE_DEVELOPPEMENT) {

        sectionConnexion.hidden = true;

        sectionAdministration.hidden = false;

        initialiserMenus();

        return;

    }

    sectionConnexion.hidden = false;

    sectionAdministration.hidden = true;

}


formulaireConnexion.addEventListener(
    "submit",
    async function(evenement) {

        evenement.preventDefault();

        const motDePasseSaisi = motDePasse.value;

        if (!motDePasseSaisi) {

            erreurConnexion.textContent =
                "Veuillez entrer le mot de passe d'administration.";

            erreurConnexion.hidden = false;

            return;

        }

        boutonConnexion.disabled = true;

        erreurConnexion.hidden = true;

        try {

            const reponse = await fetch(
                `${URL_WORKER}/api/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        password: motDePasseSaisi
                    })
                }
            );

            const resultat = await reponse.json();

            if (!reponse.ok || !resultat.token) {
                throw new Error(
                    resultat.message || "Mot de passe incorrect."
                );
            }

            jetonSession = resultat.token;

            motDePasse.value = "";

            sectionConnexion.hidden = true;

            sectionAdministration.hidden = false;

            initialiserMenus();

        } catch (erreur) {

            erreurConnexion.textContent = erreur.message;

            erreurConnexion.hidden = false;

        } finally {

            boutonConnexion.disabled = false;

        }

    }
);


boutonDeconnexion.addEventListener(
    "click",
    function() {

	jetonSession = null;

        reinitialiserEditeur();

	activerOnglet("sectionModeles");

        categorieModele.value = "";

        numeroModele.replaceChildren();

        const option = document.createElement("option");

        option.value = "";

        option.textContent = "Choisir un modèle";

        option.disabled = true;

        option.selected = true;

        numeroModele.appendChild(option);

        numeroModele.disabled = true;

        sectionAdministration.hidden = true;

        sectionConnexion.hidden = false;

    }
);


/* ============================================================
   10. NAVIGATION ENTRE LES ONGLETS
============================================================ */

function initialiserOnglets() {

    onglets.forEach(onglet => {

        onglet.addEventListener(
            "click",
            function() {

                const panneauCible =
                    onglet.dataset.onglet;

                activerOnglet(panneauCible);

            }
        );

    });


    /* Afficher les modèles de lettres par défaut */

    activerOnglet("sectionModeles");

}


function activerOnglet(idPanneau) {

    panneauxOnglets.forEach(panneau => {

        const actif = panneau.id === idPanneau;

        panneau.hidden = !actif;

        panneau.classList.toggle(
            "actif",
            actif
        );

    });


    onglets.forEach(onglet => {

        const actif =
            onglet.dataset.onglet === idPanneau;

        onglet.classList.toggle(
            "actif",
            actif
        );

        onglet.setAttribute(
            "aria-selected",
            actif ? "true" : "false"
        );

    });

}


/* ============================================================
   10. INITIALISER LES MENUS
============================================================ */

function initialiserMenus() {

    initialiserOnglets();

    initialiserGestionPDFMutation();

    initialiserDisponibilites();

    categorieModele.addEventListener(
        "change",
        afficherModelesDisponibles
    );

    numeroModele.addEventListener(
        "change",
        chargerModeleSelectionne
    );


    boutonAjouterParagraphe.addEventListener(
        "click",
        function() {

            ajouterLigneEdition(
                listeParagraphes,
                "",
                "paragraphe"
            );

            signalerModificationsNonEnregistrees();

        }
    );

    boutonAnnulerModifications.addEventListener(
        "click",
        demanderAnnulationModifications
    );

    boutonEnregistrerModele.addEventListener(
        "click",
        demanderEnregistrementModele
    );

    boutonPrevisualiserModele.addEventListener(
	"click",
	previsualiserVersionsModele
    );

    boutonAnnulerModale.addEventListener(
        "click",
        fermerModale
    );

    boutonConfirmerModale.addEventListener(
        "click",
        confirmerActionModale
    );

    document.addEventListener(
        "keydown",
        function(evenement) {

            if (
                evenement.key === "Escape" &&
                !modaleConfirmation.hidden
            ) {

                fermerModale();

            }

        }
    );

}


/* ============================================================
   11. AFFICHER LES MODÈLES DISPONIBLES
============================================================ */

function afficherModelesDisponibles() {

    reinitialiserEditeur();

    masquerMessage(messageSelectionModele);

    numeroModele.replaceChildren();

    const optionInitiale =
        document.createElement("option");

    optionInitiale.value = "";

    optionInitiale.textContent =
        "Choisir un modèle";

    optionInitiale.disabled = true;

    optionInitiale.selected = true;

    numeroModele.appendChild(optionInitiale);


    const categorie = categorieModele.value;

    const modeles = MODELES_DISPONIBLES[categorie];


    if (!modeles || modeles.length === 0) {

        numeroModele.disabled = true;

        messageSelectionModele.textContent =
            "Aucun modèle n'est disponible dans cette catégorie.";

        return;

    }


    for (const modele of modeles) {

        const option = document.createElement("option");

        option.value = modele.numero;

        option.textContent = `Modèle ${modele.numero}`;

        numeroModele.appendChild(option);

    }


    numeroModele.disabled = false;

}


/* ============================================================
   12. TROUVER LE CHEMIN D'UN MODÈLE
============================================================ */

function trouverModele(categorie, numero) {

    const modeles = MODELES_DISPONIBLES[categorie];

    if (!modeles) {
        return null;
    }

    return modeles.find(
        modele => modele.numero === numero
    ) || null;

}


/* ============================================================
   13. CHARGER UN FICHIER MODÈLE
============================================================ */

function chargerFichierModele(chemin, numero) {

    return new Promise(
        function(resolve, reject) {

            /*
                Si le fichier a déjà été chargé,
                on réutilise son contenu.
            */

            if (fichiersDejaCharges.has(chemin)) {

                resolve(
                    copierObjet(
                        fichiersDejaCharges.get(chemin)
                    )
                );

                return;

            }


            const numeroAvantChargement =
                window.MODELES_LETTRES
                    ? window.MODELES_LETTRES[numero]
                    : undefined;


            const script = document.createElement("script");

            script.src = chemin;

            script.async = true;


            script.onload = function() {

                const modele =
                    window.MODELES_LETTRES
                        ? window.MODELES_LETTRES[numero]
                        : null;


                if (!modele) {

                    reject(
                        new Error(
                            `Le fichier a été chargé, mais le modèle ${numero} est introuvable dans window.MODELES_LETTRES.`
                        )
                    );

                    return;

                }


                const copie = copierObjet(modele);

                fichiersDejaCharges.set(
                    chemin,
                    copie
                );

                resolve(
                    copierObjet(copie)
                );

            };


            script.onerror = function() {

                reject(
                    new Error(
                        `Impossible de charger le fichier : ${chemin}`
                    )
                );

            };


            document.head.appendChild(script);

        }
    );

}


/* ============================================================
   14. CHARGER LE MODÈLE SÉLECTIONNÉ
============================================================ */

async function chargerModeleSelectionne() {

    reinitialiserEditeur();

    const categorie = categorieModele.value;

    const numero = numeroModele.value;

    if (!categorie || !numero) {
        return;
    }


    const modeleConfiguration =
        trouverModele(categorie, numero);


    if (!modeleConfiguration) {

        afficherMessage(
            messageSelectionModele,
            "Le modèle sélectionné est introuvable.",
            "erreur"
        );

        return;

    }


    messageSelectionModele.textContent =
        `Chargement du modèle ${numero}...`;

    messageSelectionModele.hidden = false;

    numeroModele.disabled = true;


    try {

        const modele = await chargerFichierModele(
            modeleConfiguration.chemin,
            numero
        );


        validerStructureModele(modele);


        modeleActuel = copierObjet(modele);

        modeleOriginal = copierObjet(modele);

        cheminModeleActuel =
            modeleConfiguration.chemin;


        afficherModeleDansEditeur();


        messageSelectionModele.hidden = true;

        editeurModele.hidden = false;


    } catch (erreur) {

        afficherMessage(
            messageSelectionModele,
            erreur.message,
            "erreur"
        );

    } finally {

        numeroModele.disabled = false;

    }

}


/* ============================================================
   15. VALIDER LA STRUCTURE DU MODÈLE
============================================================ */

function validerStructureModele(modele) {

    if (!modele || typeof modele !== "object") {

        throw new Error(
            "Le fichier ne contient pas un modèle valide."
        );

    }


    const proprietesRequises = [
        "numero",
        "titre",
        "destinataire",
        "objet",
        "salutation",
        "paragraphes",
        "formulePolitesse",
        "signature",
        "copieConforme"
    ];


    for (const propriete of proprietesRequises) {

        if (!(propriete in modele)) {

            throw new Error(
                `La propriété « ${propriete} » est absente du modèle.`
            );

        }

    }


    if (!Array.isArray(modele.destinataire)) {

        throw new Error(
            "La propriété « destinataire » doit être un tableau."
        );

    }


    if (!Array.isArray(modele.paragraphes)) {

        throw new Error(
            "La propriété « paragraphes » doit être un tableau."
        );

    }


    if (
        String(modele.numero) !==
        String(numeroModele.value)
    ) {

        throw new Error(
            "Le numéro du modèle ne correspond pas au fichier sélectionné."
        );

    }

}


/* ============================================================
   16. AFFICHER LE MODÈLE DANS L'ÉDITEUR
============================================================ */

function afficherModeleDansEditeur() {

    titreModeleEdite.textContent =
        modeleActuel.titre;

    badgeNumeroModele.textContent =
        modeleActuel.numero;


    /* DESTINATAIRE */

    destinataireModele.value =
        modeleActuel.destinataire.join("\n");

    protegerVariables(
        destinataireModele,
        destinataireModele.value
    );


    /* OBJET */

    objetModele.value =
        modeleActuel.objet;

    protegerVariables(
        objetModele,
        modeleActuel.objet
    );


    /* SALUTATION */

    salutationModele.value =
        modeleActuel.salutation;

    protegerVariables(
        salutationModele,
        modeleActuel.salutation
    );


    /* PARAGRAPHES */

    listeParagraphes.replaceChildren();

    for (const paragraphe of modeleActuel.paragraphes) {

        ajouterLigneEdition(
            listeParagraphes,
            paragraphe,
            "paragraphe"
        );

    }


    /* FORMULE DE POLITESSE */

    formulePolitesse.value =
        modeleActuel.formulePolitesse;

    protegerVariables(
        formulePolitesse,
        modeleActuel.formulePolitesse
    );


    /* COPIE CONFORME */

    copieConforme.value =
        modeleActuel.copieConforme;

    protegerVariables(
        copieConforme,
        modeleActuel.copieConforme
    );


    /* ÉCOUTE DES MODIFICATIONS */

    const champsSimples = [
        destinataireModele,
        objetModele,
        salutationModele,
        formulePolitesse,
        copieConforme
    ];


    for (const champ of champsSimples) {

        champ.addEventListener(
            "input",
            signalerModificationsNonEnregistrees
        );

    }


    masquerMessage(messageModele);

}


/* ============================================================
   17. CRÉER UNE LIGNE D'ÉDITION
============================================================ */

function ajouterLigneEdition(
    conteneur,
    valeur,
    type
) {

    const ligne = document.createElement("div");

    ligne.className = "ligne-edition";


    let champ;


    if (type === "paragraphe") {

        champ = document.createElement("textarea");

        champ.rows = 3;

    } else {

        champ = document.createElement("input");

        champ.type = "text";

    }


    champ.className = "champ-edition";

    champ.value = valeur;

    champ.autocomplete = "off";


    /*
        Protection des variables du paragraphe.
    */

    protegerVariables(
        champ,
        valeur
    );


    champ.addEventListener(
        "input",
        signalerModificationsNonEnregistrees
    );


    ligne.appendChild(champ);

    conteneur.appendChild(ligne);

}


/* ============================================================
   18. RÉCUPÉRER LES VALEURS DES LISTES
============================================================ */

function recupererValeursListe(conteneur) {

    return Array.from(
        conteneur.querySelectorAll(".champ-edition")
    ).map(
        champ => champ.value
    );

}


/* ============================================================
   19. SYNCHRONISER L'ÉDITEUR AVEC LE MODÈLE
============================================================ */

function synchroniserModele() {

    if (!modeleActuel) {
        return;
    }


    modeleActuel.destinataire =
        destinataireModele.value.split("\n");


    modeleActuel.objet =
        objetModele.value;


    modeleActuel.salutation =
        salutationModele.value;


    modeleActuel.paragraphes =
        recupererValeursListe(listeParagraphes);


    modeleActuel.formulePolitesse =
        formulePolitesse.value;


    modeleActuel.copieConforme =
        copieConforme.value;

}


/* ============================================================
   20. MODIFICATIONS NON ENREGISTRÉES
============================================================ */

function signalerModificationsNonEnregistrees() {

    if (!modeleActuel) {
        return;
    }

    modificationsNonEnregistrees = true;

    afficherMessage(
        messageModele,
        "Des modifications ne sont pas encore enregistrées.",
        ""
    );

}


/* ============================================================
   21. VÉRIFIER SI LE MODÈLE A ÉTÉ MODIFIÉ
============================================================ */

function modeleModifie() {

    if (!modeleActuel || !modeleOriginal) {
        return false;
    }

    synchroniserModele();

    return JSON.stringify(modeleActuel) !==
        JSON.stringify(modeleOriginal);

}


/* ============================================================
   22. ANNULER LES MODIFICATIONS
============================================================ */

function demanderAnnulationModifications() {

    if (!modeleActuel) {
        return;
    }


    if (!modeleModifie()) {

        afficherModeleDansEditeur();

        afficherMessage(
            messageModele,
            "Aucune modification à annuler.",
            ""
        );

        return;

    }


    ouvrirModale(
        "Annuler les modifications",
        "Voulez-vous vraiment annuler toutes les modifications apportées à ce modèle? Le contenu original sera restauré.",
        function() {

            modeleActuel =
                copierObjet(modeleOriginal);

            afficherModeleDansEditeur();

            modificationsNonEnregistrees = false;

            fermerModale();

            afficherMessage(
                messageModele,
                "Les modifications ont été annulées.",
                "succes"
            );

        },
        "Annuler les modifications"
    );

}


/* ============================================================
   23. VALIDER LE MODÈLE
============================================================ */

function validerModele() {

    synchroniserModele();


    if (!modeleActuel) {

        throw new Error(
            "Aucun modèle n'est actuellement chargé."
        );

    }


    /* ========================================================
       VALIDATION DES CHAMPS OBLIGATOIRES
    ======================================================== */

    if (!modeleActuel.titre.trim()) {

        throw new Error(
            "Le titre du modèle ne peut pas être vide."
        );

    }


    if (!modeleActuel.destinataire.length) {

        throw new Error(
            "Le destinataire doit contenir au moins une ligne."
        );

    }


    if (
        modeleActuel.destinataire.some(
            ligne => !ligne.trim()
        )
    ) {

        throw new Error(
            "Une ligne du destinataire est vide. Veuillez la compléter."
        );

    }


    if (!modeleActuel.objet.trim()) {

        throw new Error(
            "L'objet de la lettre ne peut pas être vide."
        );

    }


    if (!modeleActuel.salutation.trim()) {

        throw new Error(
            "La salutation ne peut pas être vide."
        );

    }


    if (!modeleActuel.paragraphes.length) {

        throw new Error(
            "La lettre doit contenir au moins un paragraphe."
        );

    }


    if (
        modeleActuel.paragraphes.length <
        modeleOriginal.paragraphes.length
    ) {

        throw new Error(
            "Un ou plusieurs paragraphes originaux ont été supprimés."
        );

    }


    if (
        modeleActuel.paragraphes.some(
            paragraphe => !paragraphe.trim()
        )
    ) {

        throw new Error(
            "Un paragraphe est vide. Veuillez le compléter."
        );

    }


    if (!modeleActuel.formulePolitesse.trim()) {

        throw new Error(
            "La formule de politesse ne peut pas être vide."
        );

    }



    /* ========================================================
       VALIDATION DES VARIABLES
    ======================================================== */

    const champsAvecVariables = [

        {
            nom: "Destinataire",
            original: modeleOriginal.destinataire.join("\n"),
            actuel: modeleActuel.destinataire.join("\n")
        },

        {
            nom: "Objet",
            original: modeleOriginal.objet,
            actuel: modeleActuel.objet
        },

        {
            nom: "Salutation",
            original: modeleOriginal.salutation,
            actuel: modeleActuel.salutation
        },

        {
            nom: "Formule de politesse",
            original: modeleOriginal.formulePolitesse,
            actuel: modeleActuel.formulePolitesse
        },

        {
            nom: "Copie conforme",
            original: modeleOriginal.copieConforme,
            actuel: modeleActuel.copieConforme
        }

    ];


    for (const champ of champsAvecVariables) {

        const variablesOriginales =
            extraireVariables(champ.original);

        const variablesActuelles =
            extraireVariables(champ.actuel);


        if (
            JSON.stringify(variablesOriginales) !==
            JSON.stringify(variablesActuelles)
        ) {

            throw new Error(
                `Une variable entre accolades a été modifiée ou supprimée dans le champ « ${champ.nom} ».`
            );

        }

    }


    /*
        Vérifier les variables de chaque paragraphe original.
        Les paragraphes supplémentaires sont permis.
    */

    for (
        let i = 0;
        i < modeleOriginal.paragraphes.length;
        i++
    ) {

        const variablesOriginales =
            extraireVariables(
                modeleOriginal.paragraphes[i]
            );

        const variablesActuelles =
            extraireVariables(
                modeleActuel.paragraphes[i]
            );


        if (
            JSON.stringify(variablesOriginales) !==
            JSON.stringify(variablesActuelles)
        ) {

            throw new Error(
                `Une variable entre accolades a été modifiée ou supprimée dans le paragraphe ${i + 1}.`
            );

        }

    }


    /* ========================================================
       VALIDATION DES PROPRIÉTÉS PROTÉGÉES
    ======================================================== */

    const proprietesProtegees = [
        "numero",
        "listeAnnees",
        "titre",
        "lieuEtDate"
    ];


    for (const propriete of proprietesProtegees) {

        if (
            JSON.stringify(modeleActuel[propriete]) !==
            JSON.stringify(modeleOriginal[propriete])
        ) {

            throw new Error(
                `La propriété protégée « ${propriete} » a été modifiée.`
            );

        }

    }

}


/* ============================================================
   24. DEMANDER L'ENREGISTREMENT
============================================================ */


function demanderEnregistrementModele() {

    if (!modeleActuel) {
        return;
    }

    try {

        validerModele();

    } catch (erreur) {

        afficherMessage(
            messageModele,
            erreur.message,
            "erreur"
        );

        return;

    }

    if (!modeleModifie()) {

        afficherMessage(
            messageModele,
            "Aucune modification à enregistrer.",
            ""
        );

        return;

    }

    ouvrirModale(
        "Confirmer l'enregistrement",
        "Le modèle a été validé. Confirmez-vous l'enregistrement des modifications directement dans le fichier correspondant sur GitHub ?",
        confirmerEnregistrementLocal,
        "Enregistrer dans GitHub"
    );

}




/* ============================================================
   PRÉVISUALISER LES VERSIONS ORIGINALE ET MODIFIÉE
============================================================ */

function previsualiserVersionsModele() {

    if (!modeleActuel || !modeleOriginal) {

        afficherMessage(
            messageModele,
            "Aucun modèle n'est actuellement chargé.",
            "erreur"
        );

        return;

    }


    /*
        Vérifier que le générateur PDF est disponible.
    */

    if (typeof creerPDFLettre !== "function") {

        afficherMessage(
            messageModele,
            "Le générateur PDF n'a pas été chargé correctement.",
            "erreur"
        );

        return;

    }


    /*
        Synchroniser les champs de l'éditeur
        avec le modèle actuellement modifié.
    */

    synchroniserModele();


    /*
        Ouvrir les deux onglets immédiatement
        pour éviter le blocage des fenêtres contextuelles.
    */

    const fenetreOriginale =
        window.open("about:blank", "_blank");

    const fenetreModifiee =
        window.open("about:blank", "_blank");


    if (!fenetreOriginale || !fenetreModifiee) {

        if (fenetreOriginale) {
            fenetreOriginale.close();
        }

        if (fenetreModifiee) {
            fenetreModifiee.close();
        }

        afficherMessage(
            messageModele,
            "Autorisez les fenêtres contextuelles de votre navigateur pour afficher les deux PDF.",
            "erreur"
        );

        return;

    }


    try {

        /*
            Données volontairement vides.

            Les variables entre accolades demeurent
            visibles dans les lettres vierges.
        */

        const donneesApercu = {

            signatureData: null,

            adresse: "",

            ville: "",

            codePostal: "",

            matricule: ""

        };


        /*
            VERSION ORIGINALE
        */

        const pdfOriginal = creerPDFLettre(
            copierObjet(modeleOriginal),
            donneesApercu,
            false
        );


        /*
            VERSION MODIFIÉE
        */

        const pdfModifie = creerPDFLettre(
            copierObjet(modeleActuel),
            donneesApercu,
            false
        );


        /*
            Transformer les PDF en fichiers temporaires.
        */

        const urlOriginale = URL.createObjectURL(
            pdfOriginal.output("blob")
        );

        const urlModifiee = URL.createObjectURL(
            pdfModifie.output("blob")
        );


        /*
            Afficher les deux versions.
        */

        fenetreOriginale.location.href =
            urlOriginale;

        fenetreModifiee.location.href =
            urlModifiee;


        afficherMessage(
            messageModele,
            "Les deux versions de la lettre ont été générées.",
            "succes"
        );


    } catch (erreur) {

        fenetreOriginale.close();

        fenetreModifiee.close();

        afficherMessage(
            messageModele,
            `Impossible de générer les aperçus : ${erreur.message}`,
            "erreur"
        );

    }

}



/* ============================================================
   25. CONFIRMER L'ENREGISTREMENT
============================================================ */

async function confirmerEnregistrementLocal() {

    try {

        if (!modeleActuel || !cheminModeleActuel) {

            throw new Error(
                "Aucun modèle n'est actuellement sélectionné."
            );

        }

        // S'assurer que les champs sont synchronisés.

        synchroniserModele();

        // Vérifier une dernière fois le modèle.

        validerModele();

        const numero = String(modeleActuel.numero);

        // Retirer ../ du chemin pour le Worker.

        const cheminGitHub = cheminModeleActuel.replace(
            /^(?:\.\.\/)+/,
            ""
        );

        // Reconstruire le fichier JavaScript.

        const sourceModele = genererSourceModele(
            modeleActuel
        );

        // Convertir le fichier en Base64.

        const contenuBase64 = convertirTexteEnBase64(
            sourceModele
        );

        // Envoyer le fichier au Worker.

        await communiquerAvecWorkerPDF("POST", {

            path: cheminGitHub,

            contentBase64: contenuBase64,

            message: `Mise à jour du modèle de lettre ${numero}`

        });

        // Actualiser la copie originale.

        modeleOriginal = copierObjet(modeleActuel);

        modificationsNonEnregistrees = false;

        // Actualiser également la copie conservée en mémoire.

        fichiersDejaCharges.set(
            cheminModeleActuel,
            copierObjet(modeleActuel)
        );

        // Afficher la confirmation dans la modale.

        afficherSuccesEnregistrementModale(
            `Le modèle ${numero} a été enregistré avec succès dans GitHub.`
        );

    } catch (erreur) {

        afficherMessage(
            messageModele,
            `Impossible d'enregistrer le modèle : ${erreur.message}`,
            "erreur"
        );

        throw erreur;

    }

}



/* ============================================================
   26. MODALE
============================================================ */

function afficherSuccesEnregistrementModale(message) {

    titreModale.textContent =
        "Enregistrement terminé";

    texteModale.hidden = true;

    erreurModale.hidden = true;

    confirmationReussiteModale.hidden = false;

    texteReussiteModale.textContent = message;

    boutonAnnulerModale.hidden = true;

    boutonConfirmerModale.textContent = "Fermer";

    // Le prochain clic sur le bouton fermera la modale.

    actionModale = fermerModale;

}

function ouvrirModale(
    titre,
    texte,
    action,
    texteBouton = "Confirmer"
) {

    titreModale.textContent = titre;

    texteModale.textContent = texte;

    texteModale.hidden = false;

    actionModale = action;

    erreurModale.hidden = true;

    confirmationReussiteModale.hidden = true;

    boutonAnnulerModale.hidden = false;

    boutonConfirmerModale.textContent =
        texteBouton;

    modaleConfirmation.hidden = false;

    boutonConfirmerModale.focus();

}


function fermerModale() {

    modaleConfirmation.hidden = true;

    actionModale = null;

    erreurModale.hidden = true;

}


async function confirmerActionModale() {

    if (!actionModale) {
        return;
    }


    try {

        await actionModale();

    } catch (erreur) {

        erreurModale.textContent =
            erreur.message;

        erreurModale.hidden = false;

    }

}


/* ============================================================
   27. INITIALISATION
============================================================ */

initialiserAdministration();
