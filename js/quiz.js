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

// njibou les 3 éléments mel HTML bel id
const formulaire = document.getElementById("quizForm");
const zone = document.getElementById("questions");
const resultat = document.getElementById("resultat");

// l kol question (i = numéro, yabda men 0)
questions.forEach(function (question, i) {
    // nasn3ou cadre lel question
    const bloc = document.createElement("fieldset");
    // na3tiwah classes Bootstrap (carte, ombre, espace)
    bloc.className = "card shadow-sm p-4 mb-3";
    // nasn3ou el titre
    const titre = document.createElement("legend");
    // style el titre
    titre.className = "float-none h5";
    // nektbou numéro + question
    titre.textContent = (i + 1) + ". " + question.q;
    // n7ottou el titre west el cadre
    bloc.appendChild(titre);

    // l kol choix (j = position mte3ou)
    question.choix.forEach(function (texte, j) {
        // label : ki tenzel 3al ktiba yet5tar el choix
        const label = document.createElement("label");
        // kol choix f star
        label.className = "d-block mb-2";
        // nasn3ou input
        const radio = document.createElement("input");
        // naw3ou radio (da2ira)
        radio.type = "radio";
        // nafs el name = tekhtar wa7ed bark
        radio.name = "q" + i;
        // valeur = position el choix
        radio.value = j;
        // style Bootstrap
        radio.className = "form-check-input me-2";
        // lazem tjeweb
        radio.required = true;
        // n7ottou el radio fel label
        label.appendChild(radio);
        // nzidou el texte b7dheh
        label.appendChild(document.createTextNode(texte));
        // n7ottou el label fel cadre
        bloc.appendChild(label);
    });
    // n7ottou el cadre fel page
    zone.appendChild(bloc);
});

// ki tenzel 3la Valider
formulaire.addEventListener("submit", function (e) {
    // ma t3awedch tcharji el page
    e.preventDefault();
    // la note tabda men 0
    let note = 0;
    // liste numérotée lel correction
    const liste = document.createElement("ol");
    // nsal7ou question b question
    questions.forEach(function (question, i) {
        // el radio elli cochitou
        const choisi = formulaire.querySelector("input[name='q" + i + "']:checked");
        // s7i7 wala le ? (Number t7awel el texte l 3dad)
        const juste = Number(choisi.value) === question.bonne;
        // ken s7i7 nzidou no9ta
        if (juste) note++;
        // ligne jdida
        const ligne = document.createElement("li");
        // akhdhar ken s7i7, a7mar ken ghalet
        ligne.className = juste ? "text-success" : "text-danger";
        // ✔ wala ✘ + question + réponse s7i7a
        ligne.textContent = (juste ? "✔ " : "✘ ") + question.q + " Réponse correcte : " + question.choix[question.bonne];
        // nzidouha lel liste
        liste.appendChild(ligne);
    });
    // nektbou la note
    resultat.innerHTML = "<h2>Votre note : " + note + " / " + questions.length + "</h2>";
    // nzidou el correction
    resultat.appendChild(liste);
    // nwarriw el résultat
    resultat.classList.remove("d-none");
    // el page tahbet wa7adha lel résultat
    resultat.scrollIntoView({ behavior: "smooth" });
});

// ki tenzel 3la Recommencer : n5abbiw el résultat
formulaire.addEventListener("reset", function () {
    resultat.classList.add("d-none");
});