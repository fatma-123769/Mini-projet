// Les questions : texte, choix, et position de la bonne réponse (0, 1 ou 2)
const questions = [
    { q: "Que signifie HTML ?", choix: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Main Link"], bonne: 0 },
    { q: "Quelle balise crée un lien ?", choix: ["<link>", "<a>", "<href>"], bonne: 1 },
    { q: "Quelle balise affiche une image ?", choix: ["<image>", "<src>", "<img>"], bonne: 2 },
    { q: "À quoi sert le CSS ?", choix: ["Mettre en forme la page", "Gérer la base de données", "Héberger le site"], bonne: 0 },
    { q: "Quelle propriété CSS change la couleur du texte ?", choix: ["font-style", "color", "background-color"], bonne: 1 },
    { q: "Dans Bootstrap, en combien de colonnes est divisée la grille ?", choix: ["6", "10", "12"], bonne: 2 },
    { q: "Quel mot-clé déclare une constante en JavaScript ?", choix: ["const", "var", "static"], bonne: 0 },
    { q: "Quelle méthode sélectionne un élément par son id ?", choix: ["getElement()", "getElementById()", "selectId()"], bonne: 1 },
    { q: "Quel événement se produit lors d'un clic ?", choix: ["onchange", "onload", "onclick"], bonne: 2 },
    { q: "Quelle balise contient le titre de l'onglet ?", choix: ["<title>", "<h1>", "<header>"], bonne: 0 }
];

const formulaire = document.getElementById("quizForm");
const zone = document.getElementById("questions");
const resultat = document.getElementById("resultat");

// Afficher les questions dans le formulaire
questions.forEach(function (question, i) {
    const bloc = document.createElement("fieldset");
    bloc.className = "card shadow-sm p-4 mb-3";

    const titre = document.createElement("legend");
    titre.className = "float-none h5";
    titre.textContent = (i + 1) + ". " + question.q;
    bloc.appendChild(titre);

    question.choix.forEach(function (texte, j) {
        const label = document.createElement("label");
        label.className = "d-block mb-2";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "q" + i;
        radio.value = j;
        radio.className = "form-check-input me-2";
        radio.required = true;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(texte));
        bloc.appendChild(label);
    });

    zone.appendChild(bloc);
});

// Corriger quand on clique sur « Valider »
formulaire.addEventListener("submit", function (e) {
    e.preventDefault(); // empêche le rechargement de la page

    let note = 0;
    const liste = document.createElement("ol");

    questions.forEach(function (question, i) {
        const choisi = formulaire.querySelector("input[name='q" + i + "']:checked");
        const juste = Number(choisi.value) === question.bonne;
        if (juste) note++;

        const ligne = document.createElement("li");
        ligne.className = juste ? "text-success" : "text-danger";
        ligne.textContent = (juste ? "✔ " : "✘ ") + question.q + " Réponse correcte : " + question.choix[question.bonne];
        liste.appendChild(ligne);
    });

    resultat.innerHTML = "<h2>Votre note : " + note + " / " + questions.length + "</h2>";
    resultat.appendChild(liste);
    resultat.classList.remove("d-none");
    resultat.scrollIntoView({ behavior: "smooth" });
});

// Recommencer
formulaire.addEventListener("reset", function () {
    resultat.classList.add("d-none");
});