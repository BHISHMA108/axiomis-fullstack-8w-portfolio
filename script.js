
// ==============================
// CONTACT FORM VALIDATION
// ==============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const charCount = document.getElementById("char-count");
  const formStatus = document.getElementById("form-status");

  const MIN_MESSAGE_LENGTH = 10;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(input, errorEl, message) {
    const group = input.closest(".form-group");
    if (message) {
      group.classList.add("invalid");
      group.classList.remove("valid");
      errorEl.textContent = message;
      return false;
    } else {
      group.classList.remove("invalid");
      group.classList.add("valid");
      errorEl.textContent = "";
      return true;
    }
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) return setFieldState(nameInput, nameError, "Name is required.");
    if (value.length < 2)
      return setFieldState(
        nameInput,
        nameError,
        "Name must be at least 2 characters."
      );
    return setFieldState(nameInput, nameError, "");
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value)
      return setFieldState(emailInput, emailError, "Email is required.");
    if (!emailRegex.test(value))
      return setFieldState(
        emailInput,
        emailError,
        "Please enter a valid email address."
      );
    return setFieldState(emailInput, emailError, "");
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (!value)
      return setFieldState(messageInput, messageError, "Message is required.");
    if (value.length < MIN_MESSAGE_LENGTH)
      return setFieldState(
        messageInput,
        messageError,
        `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`
      );
    return setFieldState(messageInput, messageError, "");
  }

  // Live character counter & inline validation on blur/input
  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  messageInput.addEventListener("input", () => {
    const len = messageInput.value.trim().length;
    charCount.textContent =
      len < MIN_MESSAGE_LENGTH
        ? `${len} / ${MIN_MESSAGE_LENGTH} min`
        : `${len} characters`;
    if (messageInput.closest(".form-group").classList.contains("invalid")) {
      validateMessage();
    }
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
      formStatus.textContent =
        "Thank you! Your message has been validated and sent.";
      formStatus.className = "success";

      contactForm.reset();
      charCount.textContent = `0 / ${MIN_MESSAGE_LENGTH} min`;

      contactForm
        .querySelectorAll(".form-group")
        .forEach((group) => group.classList.remove("valid", "invalid"));
    } else {
        formStatus.textContent = "Please fix the errors above and try again.";
        formStatus.className = "error";
    }
});
}

const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeToggle.textContent = "Switch to Light Mode";
    }else{
        themeToggle.textContent = "Switch to Dark Mode";
    }

})

