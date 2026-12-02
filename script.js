var contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var fullName = document.getElementById("fullName").value.trim();
    var emailAddress = document.getElementById("emailAddress").value.trim();
    var contactMethod = document.getElementById("contactMethod").value;
    var message = document.getElementById("message").value.trim();

    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var methodError = document.getElementById("methodError");
    var messageError = document.getElementById("messageError");
    var successMessage = document.getElementById("successMessage");

    var formIsValid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    methodError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    if (fullName === "") {
        nameError.textContent = "Please enter your full name.";
        formIsValid = false;
    } else if (fullName.length < 3) {
        nameError.textContent =
            "Your full name must contain at least 3 characters.";
        formIsValid = false;
    }

    if (emailAddress === "") {
        emailError.textContent = "Please enter your email address.";
        formIsValid = false;
    } else if (!emailAddress.includes("@")) {
        emailError.textContent = "Please enter a valid email address.";
        formIsValid = false;
    }

    if (contactMethod === "") {
        methodError.textContent =
            "Please choose a preferred contact method.";
        formIsValid = false;
    }

    if (message === "") {
        messageError.textContent = "Please enter a message.";
        formIsValid = false;
    } else if (message.length < 10) {
        messageError.textContent =
            "Your message must contain at least 10 characters.";
        formIsValid = false;
    }

    if (formIsValid === true) {
        successMessage.textContent =
            "Thank you, " + fullName + "! Your message has been sent.";

        contactForm.reset();
    }
});