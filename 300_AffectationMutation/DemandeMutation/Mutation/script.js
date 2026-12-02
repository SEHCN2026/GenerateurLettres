
/* ============================================================
   1. MODE DÉVELOPPEUR
============================================================ */

const modeDeveloppement = false;


/* ============================================================
   2. ÉLÉMENTS DU FORMULAIRE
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

const listeEtablissements = document.getElementById("listeEtablissements");
const boutonAjouterEtablissement = document.getElementById("boutonAjouterEtablissement");


/* ============================================================
   3. ÉTAPES DISPONIBLES
============================================================ */

const toutesLesEtapes = {
    identification: document.getElementById("etapeIdentification"),
    details: document.getElementById("etapeDetails"),
    verification: document.getElementById("etapeVerification")
};

let etapesActives = ["identification"];
let etapeActuelle = 0;


/* ============================================================
   4. RÉCUPÉRATION DES RÉPONSES
============================================================ */

function obtenirValeur(id) {

    const champ = document.getElementById(id);

    return champ
        ? champ.value.trim()
        : "";

}


/* ============================================================
   5. GROUPES DE CHAMPS PAR ÉTABLISSEMENT
============================================================ */

const groupesChamps = {

    primaire: [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "20"
    ],

    secondaire: [
        "1",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13",
        "14",
        "17",
        "19",
        "20"
    ]

};


/* ============================================================
   6. ASSOCIATION DES ÉTABLISSEMENTS AUX GROUPES
============================================================ */

const groupesParEtablissement = {

    "006": "primaire",
    "008": "primaire",
    "011": "primaire",
    "015": "primaire",
    "018": "primaire",
    "019": "primaire",
    "020": "primaire",
    "026": "primaire",
    "027": "primaire",
    "028": "primaire",
    "035": "primaire",
    "036": "primaire",
    "037": "primaire",
    "039": "primaire",
    "041": "primaire",
    "044": "secondaire",
    "046": "secondaire",
    "051": "secondaire",
    "052": "secondaire",
    "058": "secondaire",
    "059": "secondaire",
    "068": "primaire",
    "075": "secondaire",
    "078": "primaire",
    "080": "primaire"

};


/* ============================================================
   7. LIBELLÉS DES CHAMPS ET DISCIPLINES
============================================================ */

const libellesChamps = Array.from(
    document.getElementById("champActuel").options
)
    .filter(option => option.value !== "")
    .reduce((objet, option) => {

        objet[option.value] = option.textContent
            .replace(/^\s*\d+\s*-\s*/, "")
            .trim();

        return objet;

    }, {});


/* ============================================================
   8. PRIORITÉS DES CHAMPS
============================================================ */

/*
    Cette liste est reconstruite automatiquement à partir :

    1. De l'ordre des fiches d'établissements.
    2. De l'ordre des champs dans chaque fiche.

    Elle conserve une structure utilisable par les fonctions
    de génération du formulaire et du PDF.
*/

let prioritesChamps = [];


function synchroniserPrioritesChamps() {

    prioritesChamps = [];

    listeEtablissements.querySelectorAll(".bloc-choix").forEach(bloc => {

        const codeEtablissement = bloc.querySelector(
            ".select-etablissement-choix"
        ).value;

        if (!codeEtablissement) {
            return;
        }

        const ordreChamps = bloc._ordreChamps || [];

        ordreChamps.forEach(codeChamp => {

            const caseACocher = bloc.querySelector(
                `.liste-champs-choix input[value="${codeChamp}"]`
            );

            if (!caseACocher || !caseACocher.checked) {
                return;
            }

            prioritesChamps.push({

                idChoix: bloc.dataset.idChoix,
                codeEtablissement,
                codeChamp,
                libelleChamp: libellesChamps[codeChamp]

            });

        });

    });


    // ACTUALISER LE RÉCAPITULATIF GLOBAL

    afficherRecapitulatifPriorites();


    return prioritesChamps;

}


/* ============================================================
   9. AFFICHAGE DES CHAMPS D'UN ÉTABLISSEMENT
============================================================ */

function afficherChampsChoix(bloc) {

    const selectEtablissement = bloc.querySelector(
        ".select-etablissement-choix"
    );

    const conteneur = bloc.querySelector(".liste-champs-choix");

    const codeEtablissement = selectEtablissement.value;

    conteneur.replaceChildren();

    bloc._ordreChamps = [];

    if (!codeEtablissement) {
        actualiserResumeFiche(bloc);
        return;
    }

    const groupe = groupesParEtablissement[codeEtablissement];

    if (!groupe || !groupesChamps[groupe]) {

        const message = document.createElement("p");

        message.className = "message-champs-indisponibles";
        message.textContent =
            "Les champs de cet établissement ne sont pas encore configurés.";

        conteneur.appendChild(message);

        actualiserResumeFiche(bloc);

        return;

    }


    // CRÉER LES CASES À COCHER

    groupesChamps[groupe].forEach(codeChamp => {

        const libelle = libellesChamps[codeChamp];

        if (!libelle) {
            return;
        }

        const ligne = document.createElement("div");

        ligne.className = "case-champ-choix";

        const caseACocher = document.createElement("input");

        caseACocher.type = "checkbox";
        caseACocher.value = codeChamp;
        caseACocher.id =
            `champChoix_${bloc.dataset.idChoix}_${codeChamp}`;

        const etiquette = document.createElement("label");

        etiquette.htmlFor = caseACocher.id;
        etiquette.textContent = libelle;

        ligne.append(caseACocher, etiquette);

        conteneur.appendChild(ligne);


        // MODIFIER LA SÉLECTION

        caseACocher.addEventListener("change", () => {

            modifierSelectionChamp(bloc, codeChamp, caseACocher.checked);

        });

    });

    actualiserResumeFiche(bloc);

}


/* ============================================================
   10. MODIFICATION DE LA SÉLECTION DES CHAMPS
============================================================ */

function modifierSelectionChamp(bloc, codeChamp, estSelectionne) {

    if (!bloc._ordreChamps) {
        bloc._ordreChamps = [];
    }

    if (estSelectionne) {

        if (!bloc._ordreChamps.includes(codeChamp)) {
            bloc._ordreChamps.push(codeChamp);
        }

    } else {

        bloc._ordreChamps = bloc._ordreChamps.filter(
            code => code !== codeChamp
        );

    }

    afficherOrdreChamps(bloc);

    actualiserResumeFiche(bloc);

    synchroniserPrioritesChamps();

}



/* ============================================================
   11. AFFICHAGE DE L'ORDRE DES CHAMPS
============================================================ */

function afficherOrdreChamps(bloc) {

    const liste = bloc.querySelector(".liste-champs-selectionnes");

    liste.replaceChildren();

    const ordreChamps = bloc._ordreChamps || [];

    if (ordreChamps.length === 0) {

        const message = document.createElement("p");

        message.className = "message-ordre-vide";
        message.textContent =
            "Cochez les champs souhaités pour définir leur ordre de préférence.";

        liste.appendChild(message);

        return;

    }


    // AFFICHER LES CHAMPS DANS LEUR ORDRE DE PRIORITÉ

    ordreChamps.forEach((codeChamp, index) => {

        const ligne = document.createElement("div");

        ligne.className = "ligne-champ-selectionne";
        ligne.draggable = true;


        // POIGNÉE DE DÉPLACEMENT

        const poignee = document.createElement("span");

        poignee.className = "poignee-glisser-champ";
        poignee.textContent = "☷";
        poignee.title = "Glisser pour modifier l'ordre";


	// NUMÉRO DE PRIORITÉ

	const numero = document.createElement("span");

	numero.className = "numero-priorite-champ";
	numero.textContent = `${index + 1}.`;


	// LIBELLÉ DU CHAMP

	const libelle = document.createElement("span");

	libelle.className = "libelle-champ-selectionne";
	libelle.textContent = libellesChamps[codeChamp];


        // ZONE DES BOUTONS

        const zoneBoutons = document.createElement("div");

        zoneBoutons.className = "boutons-deplacement-champ";


        // BOUTON MONTER

        const boutonMonter = document.createElement("button");

        boutonMonter.type = "button";
        boutonMonter.textContent = "↑";
        boutonMonter.title = "Déplacer vers le haut";
        boutonMonter.className = "bouton-deplacement-champ";
        boutonMonter.disabled = index === 0;


        // BOUTON DESCENDRE

        const boutonDescendre = document.createElement("button");

        boutonDescendre.type = "button";
        boutonDescendre.textContent = "↓";
        boutonDescendre.title = "Déplacer vers le bas";
        boutonDescendre.className = "bouton-deplacement-champ";
        boutonDescendre.disabled = index === ordreChamps.length - 1;


        zoneBoutons.append(
            boutonMonter,
            boutonDescendre
        );

        ligne.append(
            poignee,
	    numero,
            libelle,
            zoneBoutons
        );

        liste.appendChild(ligne);


        // DÉPLACER VERS LE HAUT

        boutonMonter.addEventListener("click", () => {

            deplacerChamp(bloc, index, index - 1);

        });


        // DÉPLACER VERS LE BAS

        boutonDescendre.addEventListener("click", () => {

            deplacerChamp(bloc, index, index + 1);

        });


        // DÉBUT DU GLISSER-DÉPOSER

        ligne.addEventListener("dragstart", evenement => {

            evenement.dataTransfer.effectAllowed = "move";

            evenement.dataTransfer.setData(
                "text/plain",
                index.toString()
            );

            ligne.classList.add("champ-en-deplacement");

        });


        // FIN DU GLISSER-DÉPOSER

        ligne.addEventListener("dragend", () => {

            ligne.classList.remove("champ-en-deplacement");

            liste.querySelectorAll(".glisser-sur").forEach(element => {

                element.classList.remove("glisser-sur");

            });

        });


        // SURVOL D'UNE AUTRE LIGNE

        ligne.addEventListener("dragover", evenement => {

            evenement.preventDefault();

            evenement.dataTransfer.dropEffect = "move";

            ligne.classList.add("glisser-sur");

        });


        ligne.addEventListener("dragleave", () => {

            ligne.classList.remove("glisser-sur");

        });


        // DÉPOSER LE CHAMP

        ligne.addEventListener("drop", evenement => {

            evenement.preventDefault();

            ligne.classList.remove("glisser-sur");

            const positionActuelle = parseInt(
                evenement.dataTransfer.getData("text/plain"),
                10
            );

            const nouvellePosition = index;

            if (
                Number.isNaN(positionActuelle) ||
                positionActuelle === nouvellePosition
            ) {
                return;
            }

            deplacerChamp(
                bloc,
                positionActuelle,
                nouvellePosition
            );

        });

    });

}



/* ============================================================
   RÉCAPITULATIF GLOBAL DES PRIORITÉS
============================================================ */

function afficherRecapitulatifPriorites() {

    const liste = document.getElementById("listePriorites");

    if (!liste) {
        return;
    }

    liste.replaceChildren();

    let numeroPriorite = 1;


    // PARCOURIR LES FICHES DANS LEUR ORDRE

    listeEtablissements.querySelectorAll(".bloc-choix").forEach(bloc => {

        const selectEtablissement = bloc.querySelector(
            ".select-etablissement-choix"
        );

        const codeEtablissement = selectEtablissement.value;

        const ordreChamps = bloc._ordreChamps || [];

        if (!codeEtablissement) {
            return;
        }


        // NOM DE L'ÉTABLISSEMENT

        const option = selectEtablissement.options[
            selectEtablissement.selectedIndex
        ];

        const nomEtablissement = option
            ? option.textContent.trim()
            : "Établissement";


        // CRÉER LE GROUPE

        const element = document.createElement("li");

        element.className = "element-recapitulatif-priorite";


        const titre = document.createElement("strong");

        titre.textContent = nomEtablissement;

        element.appendChild(titre);


        // LISTE DES CHAMPS

        const sousListe = document.createElement("ol");

        sousListe.className = "liste-recapitulatif-champs";

        ordreChamps.forEach(codeChamp => {

            const caseACocher = bloc.querySelector(
                `.liste-champs-choix input[value="${codeChamp}"]`
            );

            if (!caseACocher || !caseACocher.checked) {
                return;
            }

            const champ = document.createElement("li");

            champ.textContent = 
		`${numeroPriorite}. ${libellesChamps[codeChamp]}`;

            sousListe.appendChild(champ);

            numeroPriorite++;

        });


        if (sousListe.children.length > 0) {

            element.appendChild(sousListe);

        } else {

            const message = document.createElement("p");

            message.textContent = "Aucun champ sélectionné";

            element.appendChild(message);

        }

        liste.appendChild(element);

    });

}



/* ============================================================
   12. DÉPLACEMENT D'UN CHAMP
============================================================ */

function deplacerChamp(bloc, positionActuelle, nouvellePosition) {

    const ordre = bloc._ordreChamps;

    if (
        nouvellePosition < 0 ||
        nouvellePosition >= ordre.length ||
        positionActuelle < 0 ||
        positionActuelle >= ordre.length
    ) {
        return;
    }

    const champDeplace = ordre.splice(positionActuelle, 1)[0];

    ordre.splice(nouvellePosition, 0, champDeplace);

    afficherOrdreChamps(bloc);

    actualiserResumeFiche(bloc);

    synchroniserPrioritesChamps();

}


/* ============================================================
   13. RÉSUMÉ D'UNE FICHE
============================================================ */

function actualiserResumeFiche(bloc) {

    const titre = bloc.querySelector(".titre-choix");
    const resume = bloc.querySelector(".resume-choix");

    const selectEtablissement = bloc.querySelector(
        ".select-etablissement-choix"
    );

    const codeEtablissement = selectEtablissement.value;

    const numero = Array.from(
        listeEtablissements.children
    ).indexOf(bloc) + 1;


    // NOM DE L'ÉTABLISSEMENT

    let nomEtablissement = "";

    if (codeEtablissement) {

        const option = selectEtablissement.options[
            selectEtablissement.selectedIndex
        ];

        nomEtablissement = option
            ? option.textContent.trim()
            : "";

    }


    // TITRE DE LA FICHE

    if (nomEtablissement) {

        titre.textContent =
            `Choix ${numero} – ${nomEtablissement}`;

    } else {

        titre.textContent = `Choix ${numero}`;

    }


    // CHAMPS SÉLECTIONNÉS

    const ordreChamps = bloc._ordreChamps || [];

    const nombreChamps = ordreChamps.length;


    if (!codeEtablissement) {

        resume.textContent = "Sélectionnez un établissement";

    } else if (nombreChamps === 0) {

        resume.textContent = "Aucun champ sélectionné";

    } else {

        const libelles = ordreChamps.map(
            code => libellesChamps[code]
        );

        resume.textContent =
            `Champs : ${libelles.join(" → ")}`;

    }

}



/* ============================================================
   14. OUVERTURE ET FERMETURE DES FICHES
============================================================ */

let idBlocOuvert = null;


function ouvrirBlocChoix(bloc) {

    listeEtablissements.querySelectorAll(".bloc-choix").forEach(
        autreBloc => {

            const estOuvert = autreBloc === bloc;

            autreBloc.classList.toggle("ouvert", estOuvert);

            autreBloc.querySelector(".contenu-choix").hidden = !estOuvert;

            autreBloc.querySelector(".bouton-entete-choix")
                .setAttribute("aria-expanded", estOuvert);

        }
    );

    idBlocOuvert = bloc.dataset.idChoix;

}


function fermerBlocChoix(bloc) {

    bloc.classList.remove("ouvert");

    bloc.querySelector(".contenu-choix").hidden = true;

    bloc.querySelector(".bouton-entete-choix")
        .setAttribute("aria-expanded", "false");

    idBlocOuvert = null;

}


function basculerBlocChoix(bloc) {

    if (idBlocOuvert === bloc.dataset.idChoix) {

        fermerBlocChoix(bloc);

    } else {

        ouvrirBlocChoix(bloc);

    }

}


/* ============================================================
   15. AJOUT D'UN CHOIX DE MUTATION
============================================================ */

let prochainIdChoix = 1;


function ajouterBlocChoix() {

    const idChoix = prochainIdChoix++;

    const bloc = document.createElement("div");

    bloc.className = "bloc-choix";
    bloc.dataset.idChoix = idChoix;

    bloc._ordreChamps = [];


    /* --------------------------------------------------------
       EN-TÊTE DE LA FICHE
    -------------------------------------------------------- */

    const entete = document.createElement("div");

    entete.className = "entete-choix";


    // BOUTON D'OUVERTURE

    const boutonEntete = document.createElement("button");

    boutonEntete.type = "button";
    boutonEntete.className = "bouton-entete-choix";
    boutonEntete.setAttribute("aria-expanded", "false");


    const informationsEntete = document.createElement("div");

    informationsEntete.className = "informations-entete-choix";


    const titre = document.createElement("strong");

    titre.className = "titre-choix";
    titre.textContent = "Choix";


    const resume = document.createElement("span");

    resume.className = "resume-choix";
    resume.textContent = "Aucun établissement sélectionné";


    informationsEntete.append(
        titre,
        resume
    );

    boutonEntete.appendChild(informationsEntete);


    // BOUTONS DE DÉPLACEMENT ET DE SUPPRESSION

    const zoneActions = document.createElement("div");

    zoneActions.className = "boutons-deplacement";


    const boutonMonter = document.createElement("button");

    boutonMonter.type = "button";
    boutonMonter.textContent = "↑";
    boutonMonter.title = "Déplacer ce choix vers le haut";
    boutonMonter.className = "bouton-deplacement";


    const boutonDescendre = document.createElement("button");

    boutonDescendre.type = "button";
    boutonDescendre.textContent = "↓";
    boutonDescendre.title = "Déplacer ce choix vers le bas";
    boutonDescendre.className = "bouton-deplacement";


    const boutonSupprimer = document.createElement("button");

    boutonSupprimer.type = "button";
    boutonSupprimer.textContent = "×";
    boutonSupprimer.title = "Supprimer ce choix";
    boutonSupprimer.className = "bouton-supprimer";


    zoneActions.append(
        boutonMonter,
        boutonDescendre,
        boutonSupprimer
    );


    entete.append(
        boutonEntete,
        zoneActions
    );


    /* --------------------------------------------------------
       CONTENU DE LA FICHE
    -------------------------------------------------------- */

    const contenu = document.createElement("div");

    contenu.className = "contenu-choix";
    contenu.hidden = true;


    // MENU DÉROULANT DE L'ÉTABLISSEMENT

    const zoneEtablissement = document.createElement("div");

    zoneEtablissement.className = "champ-formulaire";


    const etiquetteEtablissement = document.createElement("label");

    etiquetteEtablissement.htmlFor =
        `etablissementChoix_${idChoix}`;

    etiquetteEtablissement.textContent = "Établissement";


    const selectEtablissement = document.createElement("select");

    selectEtablissement.id = `etablissementChoix_${idChoix}`;

    selectEtablissement.className = "select-etablissement-choix";


    const optionInitiale = document.createElement("option");

    optionInitiale.value = "";
    optionInitiale.textContent = "Sélectionnez un établissement";
    optionInitiale.disabled = true;
    optionInitiale.selected = true;

    selectEtablissement.appendChild(optionInitiale);


    // REPRENDRE LES ÉTABLISSEMENTS DU MENU EXISTANT

    Array.from(
        document.getElementById("etablissementActuel").options
    )
        .filter(option => option.value !== "")
        .forEach(option => {

            const nouvelleOption = document.createElement("option");

            nouvelleOption.value = option.value;
            nouvelleOption.textContent = option.textContent;

            selectEtablissement.appendChild(nouvelleOption);

        });


    zoneEtablissement.append(
        etiquetteEtablissement,
        selectEtablissement
    );


    // CHAMPS ET DISCIPLINES

    const zoneChamps = document.createElement("fieldset");

    zoneChamps.className = "zone-champs-choix";


    const titreChamps = document.createElement("legend");

    titreChamps.textContent = "Champs et disciplines";


    const listeChamps = document.createElement("div");

    listeChamps.className = "liste-champs-choix";


    // ORDRE DES CHAMPS SÉLECTIONNÉS

    const zoneOrdre = document.createElement("div");

    zoneOrdre.className = "zone-ordre-champs";


    const titreOrdre = document.createElement("h4");

    titreOrdre.textContent = "Ordre de préférence";


    const listeChampsSelectionnes = document.createElement("div");

    listeChampsSelectionnes.className = "liste-champs-selectionnes";


    zoneOrdre.append(
        titreOrdre,
        listeChampsSelectionnes
    );


    zoneChamps.append(
        titreChamps,
        listeChamps,
        zoneOrdre
    );


    contenu.append(
        zoneEtablissement,
        zoneChamps
    );


    /* --------------------------------------------------------
       ASSEMBLER LA FICHE
    -------------------------------------------------------- */

    bloc.append(
        entete,
        contenu
    );

    listeEtablissements.appendChild(bloc);


    /* --------------------------------------------------------
       ÉVÉNEMENTS
    -------------------------------------------------------- */


    // OUVRIR OU FERMER LA FICHE

    boutonEntete.addEventListener("click", () => {

        basculerBlocChoix(bloc);

    });


    // CHANGER D'ÉTABLISSEMENT

    selectEtablissement.addEventListener("change", () => {

        afficherChampsChoix(bloc);

        synchroniserPrioritesChamps();

    });


    // DÉPLACER VERS LE HAUT

    boutonMonter.addEventListener("click", () => {

        const blocPrecedent = bloc.previousElementSibling;

        if (!blocPrecedent) {
            return;
        }

        listeEtablissements.insertBefore(bloc, blocPrecedent);

        renumeroterBlocsChoix();

        synchroniserPrioritesChamps();

    });


    // DÉPLACER VERS LE BAS

    boutonDescendre.addEventListener("click", () => {

        const blocSuivant = bloc.nextElementSibling;

        if (!blocSuivant) {
            return;
        }

        listeEtablissements.insertBefore(blocSuivant, bloc);

        renumeroterBlocsChoix();

        synchroniserPrioritesChamps();

    });


    // SUPPRIMER LA FICHE

    boutonSupprimer.addEventListener("click", () => {

        const etaitOuverte = idBlocOuvert === bloc.dataset.idChoix;

        bloc.remove();

        if (etaitOuverte) {
            idBlocOuvert = null;
        }

        renumeroterBlocsChoix();

        synchroniserPrioritesChamps();

    });


    // OUVRIR AUTOMATIQUEMENT LA NOUVELLE FICHE

    ouvrirBlocChoix(bloc);

    renumeroterBlocsChoix();

    synchroniserPrioritesChamps();

    return bloc;

}


/* ============================================================
   16. RENUMÉROTATION DES FICHES
============================================================ */

function renumeroterBlocsChoix() {

    listeEtablissements.querySelectorAll(".bloc-choix").forEach(
        (bloc, index) => {

            actualiserResumeFiche(bloc);

            const boutonMonter = bloc.querySelector(
                ".bouton-deplacement:first-child"
            );

            const boutonDescendre = bloc.querySelector(
                ".bouton-deplacement:nth-child(2)"
            );

            boutonMonter.disabled = index === 0;

            boutonDescendre.disabled =
                index === listeEtablissements.children.length - 1;

        }
    );

}


/* ============================================================
   17. RÉSUMÉ DE LA DEMANDE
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

        } else if (typeof valeur === "string" && /^1er\s/.test(valeur)) {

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


        ligne.append(
            etiquette,
            contenu
        );

        liste.appendChild(ligne);

    });


    bloc.append(
        titreBloc,
        liste
    );

    resumeDemande.appendChild(bloc);

}



/* ============================================================
   18. MISE À JOUR DE LA VÉRIFICATION
============================================================ */

function mettreAJourVerification() {

    // VIDER LE RÉSUMÉ

    resumeDemande.replaceChildren();


    // SYNCHRONISER LES PRIORITÉS

    synchroniserPrioritesChamps();

    creerBoutonGenererPDF();


    // FONCTION POUR RÉCUPÉRER LE TEXTE D'UNE OPTION

    function obtenirTexteOption(id) {

        const select = document.getElementById(id);

        if (!select || select.selectedIndex < 0) {
            return "";
        }

        return select.options[select.selectedIndex].textContent.trim();

    }


    /* --------------------------------------------------------
       1. RENSEIGNEMENTS PERSONNELS
    -------------------------------------------------------- */

    ajouterBlocResume("Vos renseignements", [

        ["Prénom", obtenirValeur("prenom")],

        ["Nom", obtenirValeur("nom")],

        ["Matricule", obtenirValeur("matricule")],

        ["Établissement actuel", obtenirTexteOption("etablissementActuel")],

        ["Champ actuel", obtenirTexteOption("champActuel")]

    ]);


    /* --------------------------------------------------------
       2. CHOIX DE MUTATION
    -------------------------------------------------------- */

    const blocChoix = document.createElement("div");

    blocChoix.className = "bloc-resume";


    const titreChoix = document.createElement("h3");

    titreChoix.textContent = "Vos choix de mutation";

    blocChoix.appendChild(titreChoix);

    const listeChoix = document.createElement("dl");
    blocChoix.appendChild(listeChoix);


    let numeroPriorite = 1;
    let nombreChoix = 0;


    listeEtablissements.querySelectorAll(".bloc-choix").forEach(
        (bloc, index) => {

            const selectEtablissement = bloc.querySelector(
                ".select-etablissement-choix"
            );

            const codeEtablissement = selectEtablissement.value;

            if (!codeEtablissement) {
                return;
            }


            const option = selectEtablissement.options[
                selectEtablissement.selectedIndex
            ];

            const nomEtablissement = option
                ? option.textContent.trim()
                : "Établissement";


            // RÉCUPÉRER LES CHAMPS SÉLECTIONNÉS DANS LE BON ORDRE

            const ordreChamps = bloc._ordreChamps || [];

            const champsSelectionnes = ordreChamps.filter(codeChamp => {

                const caseACocher = bloc.querySelector(
                    `.liste-champs-choix input[value="${codeChamp}"]`
                );

                return caseACocher && caseACocher.checked;

            });


            // CRÉER LE BLOC DE L'ÉTABLISSEMENT

            const groupe = document.createElement("div");

            groupe.className = "ligne-resume ligne-resume-choix";


            const etiquette = document.createElement("dt");

            etiquette.textContent =
                `Choix ${index + 1} – ${nomEtablissement}`;


            const contenu = document.createElement("dd");


            if (champsSelectionnes.length > 0) {

                const liste = document.createElement("ol");

                liste.start = numeroPriorite;

                champsSelectionnes.forEach(codeChamp => {

                    const element = document.createElement("li");

                    element.textContent = libellesChamps[codeChamp];

                    liste.appendChild(element);

                    numeroPriorite++;

                });

                contenu.appendChild(liste);

            } else {

                contenu.textContent = "Aucun champ sélectionné";

            }


            groupe.append(
                etiquette,
                contenu
            );

            listeChoix.appendChild(groupe);

            nombreChoix++;

        }
    );


    if (nombreChoix === 0) {

        const message = document.createElement("p");

        message.textContent = "Aucun établissement sélectionné.";

        blocChoix.appendChild(message);

    }


    resumeDemande.appendChild(blocChoix);


    /* --------------------------------------------------------
       3. EXPLICATIONS
    -------------------------------------------------------- */

    const explications = obtenirValeur("explications");

    if (explications) {

        ajouterBlocResume("Explications", [

            ["Informations complémentaires", explications]

        ]);

    }

}



/* ============================================================
   19. ZONE DE SIGNATURE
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


    resumeDemande.after(bloc);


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
                dimensions.width,
                dimensions.height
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

        if (!dessinEnCours) {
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

    contexte.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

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


            contexte.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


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
   20. CONSTRUCTION DU PARCOURS
============================================================ */

function construireParcours() {

    etapesActives = [
        "identification",
        "details",
        "verification"
    ];

}


/* ============================================================
   21. AFFICHAGE DE L'ÉTAPE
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

    compteurEtapes.textContent =
        `${numeroActuel} sur ${totalEtapes}`;

    const pourcentage = (numeroActuel / totalEtapes) * 100;

    progression.style.width = `${pourcentage}%`;

    barreProgression.setAttribute("aria-valuemax", totalEtapes);

    barreProgression.setAttribute("aria-valuenow", numeroActuel);


    // BOUTONS DE NAVIGATION

    boutonPrecedent.hidden = etapeActuelle === 0;

    boutonContinuer.hidden =
        etapeActuelle === totalEtapes - 1;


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
   22. MODALE DE VALIDATION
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

        champ.focus();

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
   23. VALIDATION DES QUESTIONS
============================================================ */

function validerEtape() {

    if (modeDeveloppement) {
        return true;
    }

    const nomEtape = etapesActives[etapeActuelle];


    // IDENTIFICATION

    if (nomEtape === "identification") {

        const champs = [
            "prenom",
            "nom",
            "matricule",
            "etablissementActuel",
            "champActuel"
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

    }


    return true;

}


/* ============================================================
   24. DÉMARRER LE FORMULAIRE
============================================================ */

boutonCommencer.addEventListener("click", () => {

    sectionPresentation.hidden = true;

    sectionFormulaire.hidden = false;

    construireParcours();

    etapeActuelle = 0;

    afficherEtape();

});


/* ============================================================
   25. BOUTON CONTINUER
============================================================ */

boutonContinuer.addEventListener("click", () => {

    if (!validerEtape()) {
        return;
    }


    if (etapeActuelle < etapesActives.length - 1) {

        etapeActuelle++;

    }


    if (typeof window.sauvegarderProgression === "function") {

        window.sauvegarderProgression();

    }


    afficherEtape();

});


/* ============================================================
   26. BOUTON PRÉCÉDENT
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
   27. INITIALISATION
============================================================ */

creerModaleValidation();

creerInterfaceSignature();


// PREMIER CHOIX

ajouterBlocChoix();


// AJOUT D'UN AUTRE CHOIX

boutonAjouterEtablissement.addEventListener("click", () => {

    ajouterBlocChoix();

});


// MASQUER LES ÉTAPES AU CHARGEMENT

Object.values(toutesLesEtapes).forEach(etape => {

    if (etape) {
        etape.hidden = true;
    }

});


etapesActives = [
    "identification",
    "details",
    "verification"
];

etapeActuelle = 0;

boutonPrecedent.hidden = true;

boutonContinuer.hidden = true;



/* ============================================================
   28. GÉNÉRATION DU PDF
============================================================ */

function creerBoutonGenererPDF() {

    if (document.getElementById("boutonGenererPDF")) {
        return;
    }

    const bouton = document.createElement("button");

    bouton.type = "button";
    bouton.id = "boutonGenererPDF";
    bouton.className = "bouton-generer-pdf";
    bouton.textContent = "Générer le PDF";

    bouton.addEventListener("click", async () => {

        bouton.disabled = true;

        try {

            synchroniserPrioritesChamps();

            await window.genererPDFMutation();

        } catch (erreur) {

            console.error(
                "Erreur lors de la génération du PDF :",
                erreur
            );

            alert(
                "Une erreur est survenue lors de la génération du PDF."
            );

        } finally {

            bouton.disabled = false;

        }

    });

    resumeDemande.after(bouton);

}


window.obtenirSignatureMutation = function() {
    return signatureData;
};
