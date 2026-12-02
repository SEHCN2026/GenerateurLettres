
/* ============================================================
   CONFIGURATION GÉNÉRALE DES DATES
============================================================ */

/*
    Ce fichier permet d'uniformiser l'affichage des dates
    dans tous les formulaires du projet.

    AFFICHAGE :
    3 novembre 2026

    VALEUR CONSERVÉE :
    2026-11-03

    Configuration :
    - Langue française
    - Dimanche comme premier jour de la semaine
    - Saisie manuelle désactivée
    - Bouton « Aujourd'hui »
*/


/* ============================================================
   INITIALISATION DES CHAMPS DE DATE
============================================================ */

function initialiserDates() {

    // Vérifier que Flatpickr est disponible.

    if (typeof flatpickr === "undefined") {

        console.error("Flatpickr n'est pas chargé.");

        return;

    }


    // Récupérer tous les champs de date de la page.

    const champsDate = document.querySelectorAll(
        'input[type="date"]'
    );


    // Configuration commune.

    champsDate.forEach(champ => {

        // Éviter d'initialiser deux fois le même champ.

        if (champ._flatpickr) {
            return;
        }


        flatpickr(champ, {

            // LANGUE

            locale: {
                ...flatpickr.l10ns.fr,
                firstDayOfWeek: 0
            },


            // FORMAT DES DATES

            dateFormat: "Y-m-d",
            altInput: true,
            altFormat: "j F Y",


            // COMPORTEMENT

            allowInput: false,
            disableMobile: true,


            // BOUTON AUJOURD'HUI

            onReady: function(selectedDates, dateStr, instance) {

                const boutonAujourdHui = document.createElement("button");

                boutonAujourdHui.type = "button";
                boutonAujourdHui.className = "bouton-date-aujourdhui";
                boutonAujourdHui.textContent = "Aujourd'hui";

                boutonAujourdHui.addEventListener("click", () => {

                    instance.setDate(new Date(), true);

                    instance.close();

                });


                instance.calendarContainer.appendChild(
                    boutonAujourdHui
                );

            }

        });

    });

}


/* ============================================================
   STYLE DU BOUTON AUJOURD'HUI
============================================================ */

function ajouterStyleDates() {

    if (document.getElementById("styleDates")) {
        return;
    }


    const style = document.createElement("style");

    style.id = "styleDates";

    style.textContent = `

        .bouton-date-aujourdhui {
            display: block;
            width: calc(100% - 16px);
            margin: 8px;
            padding: 9px;
            border: 1px solid #cbd4de;
            border-radius: 6px;
            background: #f1f4f7;
            color: #354352;
            font-family: inherit;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            transition: background .2s, border-color .2s;
        }

        .bouton-date-aujourdhui:hover {
            background: #e3e9ef;
            border-color: #aebdcb;
        }

    `;


    document.head.appendChild(style);

}


/* ============================================================
   DÉMARRAGE
============================================================ */

function demarrerConfigurationDates() {

    ajouterStyleDates();

    initialiserDates();

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        demarrerConfigurationDates
    );

}

else {

    demarrerConfigurationDates();

}
