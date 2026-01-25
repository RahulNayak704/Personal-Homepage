const PROJECTS = [
  {
    title: "Police Records",
    url: "https://github.com/RahulNayak704/Police-Records-Database-Management-System.",
    image: "images/project-placeholder.svg",
    alt: "Police Records Database Management System - Flask and SQL for complaints, convicts, equipment, gun licenses.",
  },
  {
    title: "Fuel Consumption ML",
    url: "https://github.com/RahulNayak704/Fuel-Consumption-using-Machine-Learning-Approach",
    image: "images/project-placeholder.svg",
    alt: "Fuel Consumption using Machine Learning - MPG prediction with Linear Regression, Random Forest, SVR.",
  },
  {
    title: "NBA Prediction",
    url: "https://github.com/RahulNayak704/NBA-Prediction",
    image: "images/project-placeholder.svg",
    alt: "NBA Prediction - Machine learning project for NBA-related predictions.",
  },
  {
    title: "Financial Data",
    url: "https://github.com/RahulNayak704/Financial-Data-Analysis",
    image: "images/project-placeholder.svg",
    alt: "Financial Data Analysis - Analysis and visualization of financial datasets.",
  },
];

export function renderFootball(container) {
  if (!container) return;
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();
  PROJECTS.forEach((proj, index) => {
    const link = document.createElement("a");
    const isBlack = index === 0 || index === 3;
    link.className = isBlack
      ? "football-cell football-cell--black"
      : "football-cell football-cell--white";
    link.href = proj.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Open ${proj.title} on GitHub`);
    const img = document.createElement("img");
    img.src = proj.image;
    img.alt = proj.alt;
    img.className = "football-cell-image";
    const span = document.createElement("span");
    span.className = "football-cell-title";
    span.textContent = proj.title;
    link.appendChild(img);
    link.appendChild(span);
    fragment.appendChild(link);
  });
  container.appendChild(fragment);
}
