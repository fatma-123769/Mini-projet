
const monEmail = "hadhrifatma75@gmail.com";

// njibou el formulaire bel id, w nestannaw el "submit"
document.getElementById("contactForm").addEventListener("submit", function (e) {
    // ma t3awedch tcharji el page
    e.preventDefault();

    // .value = elli ktbou el visiteur f kol champ
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const sujet = document.getElementById("sujet").value;
    const message = document.getElementById("message").value;

    // nlasqou el ktiba b3adhha ; \n = star jdid
    const corps = "Nom : " + nom + "\nEmail : " + email + "\n\n" + message;

    // mailto: ye7el el application mta3 email
    window.location.href = "mailto:" + monEmail
        + "?subject=" + encodeURIComponent(sujet)   // el sujet
        + "&body=" + encodeURIComponent(corps);     // el message

    // nwarriw el message "info" (kan m5abbi b d-none)
    document.getElementById("info").classList.remove("d-none");
});