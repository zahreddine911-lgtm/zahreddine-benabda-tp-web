
document.getElementById("year").innerHTML =
    new Date().getFullYear();


let form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Votre message a été envoyé avec succès !");

    form.reset();

});
