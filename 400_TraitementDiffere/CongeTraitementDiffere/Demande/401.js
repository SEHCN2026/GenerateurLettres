
/* ============================================================
   MODÈLE DE LETTRE : 401
   Demande de congé à traitement différé
============================================================ */

const lettre401 = {

    numero: "401",

    listeAnnees: false,

    titre: "Demande de congé à traitement différé",

    lieuEtDate: "{{ville}}, le {{dateGeneration}}",

    destinataire: [
        "Madame Julie Campagna",
        "Direction des ressources humaines",
        "Centre de services scolaire de l’Estuaire",
        "620, rue Jalbert",
        "Baie-Comeau (Qc)  G5C 0B8"
    ],

    objet: "OBJET : Congé sabbatique à traitement différé",

    salutation: "Madame,",


    paragraphes: [

        "Par la présente, conformément à l’article 5-17.00 de la convention collective, je vous demande un congé sabbatique à traitement différé dont le contrat débutera le {{dateDebutConge}}.",

        `	Mon congé sabbatique sera d’une durée :
		A)	{{caseDemiAnnee}} d’une demi-année avec traitement de :
				{{caseDemi75}} 75% étalé sur 2 ans
				{{caseDemi8334}} 83,34% étalé sur 3 ans
				{{caseDemi875}} 87,5% étalé sur 4 ans
				{{caseDemi90}} 90% étalé sur 5 ans
			Mon congé sera pris :
				{{casePremiersJours}} les 100 premiers jours ouvrables de l’année scolaire {{anneeConge}}
				{{caseDerniersJours}} les 100 derniers jours ouvrables de l’année scolaire {{anneeConge}}

		B)	{{caseAnneeComplete}} d’une année avec un traitement de :
				{{caseAnnee6666}} 66,66% étalé sur 3 ans
				{{caseAnnee75}} 75% étalé sur 4 ans
				{{caseAnnee80}} 80% étalé sur 5 ans
			Mon congé sera pris :
				{{caseAnneeCompletePeriode}} au cours de l’année scolaire {{anneeConge}}`

    ],


    formulePolitesse: "Veuillez accepter, Madame, l’expression de mes meilleurs sentiments.",

    signature: "{{prenom}} {{nom}}",

    copieConforme: "Xavier Hainse, SEHCN"

};

window.MODELES_LETTRES = window.MODELES_LETTRES || {};
window.MODELES_LETTRES["401"] = lettre401;
