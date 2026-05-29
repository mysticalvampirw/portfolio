document.addEventListener("DOMContentLoaded", async () => {
  await loadProfile();
});

async function loadProfile() {
  const profileName = document.getElementById("profile-name");
  const profileRole = document.getElementById("profile-role");
  const profileBio = document.getElementById("profile-bio");
  const profilePhoto = document.getElementById("profile-photo");
  const profileEmail = document.getElementById("profile-email");
  const profileLinkedin = document.getElementById("profile-linkedin");
  const profilePhone = document.getElementById("profile-phone");
  const footerContact = document.getElementById("footer-contact");

  try {
    const doc = await db.collection("siteContent").doc("profile").get();

    if (!doc.exists) {
      if (profilePhoto) profilePhoto.src = "../assets/eu.jpeg";
      return;
    }

    const data = doc.data();

    if (profileName) profileName.textContent = data.name || "Seu Nome";
    if (profileRole) profileRole.textContent = data.role || "Sua área profissional";
    if (profileBio) profileBio.textContent = data.bio || "Sua descrição profissional aparecerá aqui.";

    if (profilePhoto) {
      profilePhoto.src = "../assets/eu.jpeg";
      profilePhoto.alt = data.name ? `Foto de ${data.name}` : "Foto de perfil";
    }

    if (profileEmail && data.email) {
      profileEmail.textContent = data.email;
      profileEmail.href = `mailto:${data.email}`;
    }

    if (profileLinkedin && data.linkedin) {
      profileLinkedin.textContent = "LinkedIn";
      profileLinkedin.href = data.linkedin;
    }

    if (profilePhone && data.phone) {
      const cleanPhone = String(data.phone).replace(/\D/g, "");
      profilePhone.textContent = data.phone;
      profilePhone.href = cleanPhone ? `tel:+55${cleanPhone}` : "#";
    }

    if (footerContact) {
      footerContact.textContent = `Email: ${data.email || "-"} | LinkedIn: ${data.linkedin || "-"} | Telefone: ${data.phone || "-"}`;
    }
  } catch (error) {
    console.error("Erro ao carregar perfil:", error);

    if (profilePhoto) {
      profilePhoto.src = "../assets/eu.jpeg";
    }
  }
}