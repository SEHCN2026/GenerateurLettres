/* ============================================================
   CHARGEMENT DU FORMULAIRE PDF OFFICIEL
============================================================ */

async function obtenirPDFMutation() {

    const cheminPDF =
        "./formulaire-mutation-volontaire.pdf";

    const reponse = await fetch(cheminPDF);

    if (!reponse.ok) {

        throw new Error(
            "Impossible de charger le formulaire officiel de mutation."
        );

    }

    return await reponse.arrayBuffer();

}
/* ============================================================
   GENERATEUR PDF - DEMANDE DE MUTATION
============================================================ */

window.genererPDFMutation = async function() {

    const {
        PDFDocument,
        StandardFonts,
        rgb
    } = window.PDFLib;

    try {

        /* ====================================================
           1. RÉCUPÉRATION DES RENSEIGNEMENTS
        ==================================================== */

        const prenom = document.getElementById("prenom").value.trim();
        const nom = document.getElementById("nom").value.trim();
        const matricule = document.getElementById("matricule").value.trim();

        const etablissementActuel = document.getElementById("etablissementActuel").value;
        const champActuel = document.getElementById("champActuel").value;

        const explications = document.getElementById("explications").value.trim();

        const date = new Date().toLocaleDateString("fr-CA");

        /* ====================================================
           2. RÉCUPÉRATION DES CHOIX ET DE LEUR ORDRE
        ==================================================== */

        synchroniserPrioritesChamps();

        const choix = prioritesChamps.map(priorite => {

            const bloc = document.querySelector(
                `.bloc-choix[data-id-choix="${priorite.idChoix}"]`
            );

            const select = bloc.querySelector(
                ".select-etablissement-choix"
            );

            const option = select.options[select.selectedIndex];

            return {
                etablissement: option.textContent.trim(),
                champ: priorite.libelleChamp
            };

        });


        /* ====================================================
           3. CHARGEMENT DU PDF ORIGINAL
        ==================================================== */

	const donneesOriginalesPDF = await obtenirPDFMutation();

	const pdfDoc = await PDFDocument.load(donneesOriginalesPDF);

	const page1 = pdfDoc.getPages()[0];

	const formulaire = pdfDoc.getForm();

	const police = await pdfDoc.embedFont(
	    StandardFonts.Helvetica
	);

	const policeGras = await pdfDoc.embedFont(
	    StandardFonts.HelveticaBold
	);



        /* ====================================================
           4. REMPLISSAGE DES RENSEIGNEMENTS
        ==================================================== */

        formulaire.getTextField("Nom").setText(
            `${prenom} ${nom}`.trim()
        );

        formulaire.getTextField("Matricule").setText(matricule);

        formulaire.getTextField("Établissement").setText(
            etablissementActuel
        );

        formulaire.getTextField("Champ").setText(champActuel);

        formulaire.getTextField("Explications si nécessaire").setText(
            explications
        );

        formulaire.getTextField("Date").setText(date);


        /* ====================================================
           5. REMPLISSAGE DES SIX CHOIX DU FORMULAIRE
        ==================================================== */

        for (let i = 0; i < 6; i++) {

            const numero = i + 1;
            const item = choix[i];

            formulaire.getTextField(
                `ÉTABLISSEMENT ${numero}`
            ).setText(item ? item.etablissement : "");

            formulaire.getTextField(
                `CHAMP OU DISCIPLINE${numero}`
            ).setText(item ? item.champ : "");

        }


        /* ====================================================
           6. SIGNATURE
        ==================================================== */

        const signatureData = window.obtenirSignatureMutation();

	if (signatureData) {

            const signatureBase64 = signatureData.split(",")[1];

            const signatureImage = await pdfDoc.embedPng(
                signatureBase64
            );

            const dimensions = signatureImage.scale(1);

            const zone = {
                x: 146.64,
                y: 246.24,
                width: 217.32,
                height: 27.12
            };

            const facteur = Math.min(
                zone.width / dimensions.width,
                zone.height / dimensions.height
            );

            const largeur = dimensions.width * facteur;
            const hauteur = dimensions.height * facteur;

            page1.drawImage(signatureImage, {
                x: zone.x + (zone.width - largeur) / 2,
                y: zone.y + (zone.height - hauteur) / 2,
                width: largeur,
                height: hauteur
            });

        }


        /* ====================================================
           7. CRÉATION DE L'ANNEXE
        ==================================================== */

        if (choix.length > 6) {

            let pageAnnexe = pdfDoc.addPage([612, 792]);

            const marge = 55;
            const xNumero = marge;
            const xEtablissement = 105;
            const xChamp = 355;

            let y = 735;

            function dessinerEnteteAnnexe(titre) {

                pageAnnexe.drawText(titre, {
                    x: marge,
                    y,
                    size: 14,
                    font: policeGras,
                    color: rgb(0.12, 0.20, 0.32)
                });

                y -= 28;

                pageAnnexe.drawText(
                    `Employé : ${prenom} ${nom}`,
                    {
                        x: marge,
                        y,
                        size: 10,
                        font: police
                    }
                );

                pageAnnexe.drawText(
                    `Matricule : ${matricule}`,
                    {
                        x: 350,
                        y,
                        size: 10,
                        font: police
                    }
                );

                y -= 35;

                pageAnnexe.drawText("PRIORITÉ", {
                    x: xNumero,
                    y,
                    size: 9,
                    font: policeGras
                });

                pageAnnexe.drawText("ÉTABLISSEMENT", {
                    x: xEtablissement,
                    y,
                    size: 9,
                    font: policeGras
                });

                pageAnnexe.drawText("CHAMP OU DISCIPLINE", {
                    x: xChamp,
                    y,
                    size: 9,
                    font: policeGras
                });

                y -= 12;

                pageAnnexe.drawLine({
                    start: { x: marge, y },
                    end: { x: 557, y },
                    thickness: 0.8,
                    color: rgb(0.55, 0.60, 0.67)
                });

                y -= 25;
            }

            dessinerEnteteAnnexe(
                "ANNEXE - DEMANDE DE MUTATION VOLONTAIRE"
            );

            /* Les six premiers choix sont sur la page officielle.
               L'annexe commence donc à la priorité 7. */

            for (let i = 6; i < choix.length; i++) {

                if (y < 65) {

                    pageAnnexe = pdfDoc.addPage([612, 792]);

                    y = 735;

                    dessinerEnteteAnnexe(
                        "ANNEXE - SUITE DES CHOIX DE MUTATION"
                    );

                }

                const item = choix[i];

                pageAnnexe.drawText(`${i + 1}.`, {
                    x: xNumero,
                    y,
                    size: 10,
                    font: policeGras
                });

                pageAnnexe.drawText(item.etablissement, {
                    x: xEtablissement,
                    y,
                    size: 10,
                    font: police
                });

                pageAnnexe.drawText(item.champ, {
                    x: xChamp,
                    y,
                    size: 10,
                    font: police
                });

                y -= 25;

            }

        }


        /* ====================================================
           8. FINALISATION ET TÉLÉCHARGEMENT
        ==================================================== */

        formulaire.updateFieldAppearances(police);

        const pdfFinal = await pdfDoc.save();

        const fichier = new Blob(
            [pdfFinal],
            { type: "application/pdf" }
        );

        const url = URL.createObjectURL(fichier);

        const lien = document.createElement("a");

        lien.href = url;
        lien.download = `Demande_mutation_${matricule}.pdf`;

        document.body.appendChild(lien);

        lien.click();

        document.body.removeChild(lien);

        URL.revokeObjectURL(url);

    } catch (erreur) {

        console.error("Erreur PDF mutation :", erreur);

        alert(
            "Une erreur est survenue lors de la création du PDF. Consulte la console pour plus de détails."
        );

    }

};
