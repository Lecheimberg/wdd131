// Shared code for every page: footer dates and the responsive menu

function setFooterDates() {
  document.querySelector("#currentyear").textContent = `${new Date().getFullYear()}`;
  document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;
}

function setupMenu() {
  const menuButton = document.querySelector("#menu");
  const nav = document.querySelector("#site-nav");

  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
    const isOpen = nav.classList.contains("open");

    menuButton.setAttribute("aria-expanded", `${isOpen}`);
    menuButton.setAttribute("aria-label", isOpen ? `Close navigation menu` : `Open navigation menu`);
    menuButton.textContent = isOpen ? `✖` : `☰`;
  });
}

setFooterDates();
setupMenu();
