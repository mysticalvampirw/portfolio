document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const loginMessage = document.getElementById("login-message");
  const logoutBtn = document.getElementById("logout-btn");
  const adminStatus = document.getElementById("admin-status");

  const isLoginPage = window.location.pathname.includes("login.html");
  const isAdminPage = window.location.pathname.includes("admin.html");

  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      loginMessage.textContent = "Entrando...";

      try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;

        if (!user || user.email !== ADMIN_EMAIL) {
          await auth.signOut();
          loginMessage.textContent = "Acesso negado. Este e-mail não tem permissão.";
          return;
        }

        loginMessage.textContent = "Login realizado com sucesso.";
        setTimeout(() => {
          window.location.href = "admin.html";
        }, 800);
      } catch (error) {
        loginMessage.textContent = "Erro no login. Verifique email e senha.";
        console.error(error);
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await auth.signOut();
      window.location.href = "login.html";
    });
  }

  auth.onAuthStateChanged(async (user) => {
    if (isAdminPage) {
      if (!user) {
        window.location.href = "login.html";
        return;
      }

      if (user.email !== ADMIN_EMAIL) {
        await auth.signOut();
        window.location.href = "login.html";
        return;
      }

      if (adminStatus) {
        adminStatus.textContent = `Acesso liberado para ${user.email}`;
      }
    }

    if (isLoginPage && user && user.email === ADMIN_EMAIL) {
      window.location.href = "admin.html";
    }
  });
});