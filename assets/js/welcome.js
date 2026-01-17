
  const welcomeDialog = document.getElementById("welcomeDialog");
  const closeWelcome = document.getElementById("closeWelcome");
  const welcomeContinue = document.getElementById("welcomeContinue");

  const SESSION_KEY = "visited_this_session";

  document.addEventListener("DOMContentLoaded", () => {
    
    if (!sessionStorage.getItem(SESSION_KEY)) {
      welcomeDialog.showModal();
      sessionStorage.setItem(SESSION_KEY, "true");
    }
  });

  function closeWelcomeDialog() {
    welcomeDialog.close();
  }

  closeWelcome.addEventListener("click", closeWelcomeDialog);
  welcomeContinue.addEventListener("click", closeWelcomeDialog);
