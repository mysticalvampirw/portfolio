document.addEventListener("DOMContentLoaded", () => {
  console.log("admin-content.js carregou");

  const profileForm = document.getElementById("profile-form");
  const profileMessage = document.getElementById("profile-form-message");

  if (!profileForm) {
    console.log("Formulário de perfil não encontrado");
    return;
  }

  console.log("Formulário de perfil encontrado");

  loadProfileForm();

  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    console.log("Submit do perfil disparado");

    const data = {
      name: document.getElementById("profile-name-input").value.trim(),
      role: document.getElementById("profile-role-input").value.trim(),
      email: document.getElementById("profile-email-input").value.trim(),
      phone: document.getElementById("profile-phone-input").value.trim(),
      linkedin: document.getElementById("profile-linkedin-input").value.trim(),
      photoUrl: document.getElementById("profile-photo-input").value.trim(),
      bio: document.getElementById("profile-bio-input").value.trim(),
    updatedAt: new Date().toISOString() 
    };

    console.log("Dados para salvar:", data);

    profileMessage.textContent = "Salvando...";
    profileMessage.style.color = "#d1d5db";

    try {
      const currentUser = auth.currentUser;
      console.log("Usuário atual:", currentUser ? currentUser.email : "nenhum");

      if (!currentUser) {
        profileMessage.textContent = "Você não está logado.";
        profileMessage.style.color = "#f87171";
        return;
      }

      if (currentUser.email !== ADMIN_EMAIL) {
        profileMessage.textContent = "Seu email não tem permissão para salvar.";
        profileMessage.style.color = "#f87171";
        return;
      }

      await db.collection("siteContent").doc("profile").set(data, { merge: true });

      console.log("Perfil salvo no Firestore com sucesso");
      profileMessage.textContent = "Perfil salvo com sucesso.";
      profileMessage.style.color = "#4ade80";
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      profileMessage.textContent = `Erro ao salvar perfil: ${error.message}`;
      profileMessage.style.color = "#f87171";
    }
  });
});

async function loadProfileForm() {
  try {
    console.log("Tentando carregar perfil existente...");
    const doc = await db.collection("siteContent").doc("profile").get();

    if (!doc.exists) {
      console.log("Documento profile ainda não existe");
      return;
    }

    const data = doc.data();
    console.log("Perfil encontrado:", data);

    setValue("profile-name-input", data.name);
    setValue("profile-role-input", data.role);
    setValue("profile-email-input", data.email);
    setValue("profile-phone-input", data.phone);
    setValue("profile-linkedin-input", data.linkedin);
    setValue("profile-photo-input", data.photoUrl);
    setValue("profile-bio-input", data.bio);
  } catch (error) {
    console.error("Erro ao carregar perfil no admin:", error);
  }
}

function setValue(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.value = value || "";
  }
}