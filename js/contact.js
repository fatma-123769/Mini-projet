// Remplace par ta vraie adresse email
const monEmail = "votre.adresse@example.com";

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // empêche le rechargement de la page

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const sujet = document.getElementById("sujet").value;
    const message = document.getElementById("message").value;

    const corps = "Nom : " + nom + "\nEmail : " + email + "\n\n" + message;

    // Ouvre la messagerie du visiteur avec l'email déjà rempli
    window.location.href = "mailto:" + monEmail
        + "?subject=" + encodeURIComponent(sujet)
        + "&body=" + encodeURIComponent(corps);

    document.getElementById("info").classList.remove("d-none");
});
