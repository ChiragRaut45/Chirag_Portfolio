/**
 * Portfolio entry point.
 * Dependency order: theme and introduction, data, cards, dialog, launcher,
 * then dynamic-card animation observers and the GitHub repository feed.
 */
import { initTheme } from "./theme.js";
import { initIntro, initAnimations } from "./animations.js";
import { initNavigation } from "./navigation.js";
import { loadProjects, renderProjects, initProjectFilters } from "./projects.js";
import { initProjectModal } from "./modal.js";
import { initCommandPalette } from "./command-palette.js";
import { initGitHub } from "./github.js";
import { initContact } from "./contact.js";
import { initDate } from "./date.js";

function initProfilePhoto() {
  const photo = document.getElementById("profilePhoto");
  // Prefer the new asset path. Keep the original root-level photo working
  // until it is moved, so uploading the refactor does not break the portrait.
  let triedRoot = false;
  const recover = () => {
    if (!triedRoot) {
      triedRoot = true;
      photo.src = "chirag.jpg";
    } else {
      photo.hidden = true;
      photo.style.display = "none";
    }
  };
  photo.addEventListener("error", recover);
  if (photo.complete && !photo.naturalWidth) recover();
}

async function init() {
  const theme = initTheme();
  initProfilePhoto();
  initIntro();
  initNavigation();
  initContact();
  initDate();

  let projects = [];
  try {
    projects = await loadProjects();
    renderProjects(projects);
  } catch (error) {
    console.error("Unable to load featured projects:", error);
    const message = document.createElement("p");
    message.className = "project-load-error";
    message.textContent = "Featured projects could not be loaded. Please refresh or view my GitHub profile.";
    document.getElementById("cards").append(message);
  }

  initProjectFilters();
  const dialog = initProjectModal(projects);
  initCommandPalette(projects, dialog, theme);
  initAnimations(theme.getTheme);
  void initGitHub(projects);
}

void init();
