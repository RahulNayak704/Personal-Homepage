const LEAGUE_DATA = [
  {
    name: "GCP ML Engineer",
    type: "certification",
    url: null,
  },
  {
    name: "Algorithms",
    type: "course",
    url: null,
  },
  {
    name: "Foundations of AI",
    type: "course",
    url: null,
  },
  {
    name: "Police Records",
    type: "project",
    url: "https://github.com/RahulNayak704/Police-Records-Database-Management-System.",
  },
  {
    name: "DBMS",
    type: "course",
    url: null,
  },
  {
    name: "Fuel Consumption ML",
    type: "project",
    url: "https://github.com/RahulNayak704/Fuel-Consumption-using-Machine-Learning-Approach",
  },
  {
    name: "Computer Systems",
    type: "course",
    url: null,
  },
  {
    name: "NBA Prediction",
    type: "project",
    url: "https://github.com/RahulNayak704/NBA-Prediction",
  },
  {
    name: "Mobile App Dev",
    type: "course",
    url: null,
  },
  {
    name: "Financial Data",
    type: "project",
    url: "https://github.com/RahulNayak704/Financial-Data-Analysis",
  },
  {
    name: "Programming Design Paradigm",
    type: "course",
    url: null,
  },
];

let currentSort = { column: null, direction: "asc" };

function parsePoints(pointsText) {
  return parseInt(pointsText, 10);
}

function parseStat(statText) {
  return parseInt(statText, 10);
}

function sortTable(columnIndex) {
  const table = document.querySelector(".league-table tbody");
  if (!table) return;

  const rows = Array.from(table.querySelectorAll("tr.league-row"));
  const isPointsColumn = columnIndex === 7;
  const isPosColumn = columnIndex === 0;
  const isTeamColumn = columnIndex === 1;

  if (isPosColumn) return;

  const shouldReverse =
    currentSort.column === columnIndex && currentSort.direction === "asc";

  if (currentSort.column !== columnIndex) {
    currentSort.column = columnIndex;
    currentSort.direction = "asc";
  } else {
    currentSort.direction = shouldReverse ? "desc" : "asc";
  }

  rows.sort((a, b) => {
    let aVal, bVal;

    if (isTeamColumn) {
      aVal = a.querySelector(".league-team").textContent.trim();
      bVal = b.querySelector(".league-team").textContent.trim();
      return currentSort.direction === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    } else {
      const aCell = a.querySelectorAll("td")[columnIndex];
      const bCell = b.querySelectorAll("td")[columnIndex];
      if (isPointsColumn) {
        aVal = parsePoints(aCell.textContent);
        bVal = parsePoints(bCell.textContent);
      } else {
        aVal = parseStat(aCell.textContent);
        bVal = parseStat(bCell.textContent);
      }
      return currentSort.direction === "asc" ? aVal - bVal : bVal - aVal;
    }
  });

  rows.forEach((row, index) => {
    row.querySelector(".league-pos").textContent = index + 1;
    table.appendChild(row);
  });

  updateHeaderArrows();
}

function updateHeaderArrows() {
  const headers = document.querySelectorAll(".league-table th");
  headers.forEach((header, index) => {
    header.classList.remove("sort-asc", "sort-desc");
    if (index === currentSort.column) {
      header.classList.add(
        currentSort.direction === "asc" ? "sort-asc" : "sort-desc"
      );
    }
  });
}

function handleRowClick(row, teamName) {
  const teamData = LEAGUE_DATA.find((item) => item.name === teamName);
  if (!teamData) return;

  if (teamData.type === "project" && teamData.url) {
    window.open(teamData.url, "_blank", "noopener,noreferrer");
  } else if (teamData.type === "course") {
    const coursesSection = document.getElementById("courses");
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

export function initLeagueTable() {
  const table = document.querySelector(".league-table");
  if (!table) return;

  const headers = table.querySelectorAll("thead th");
  const rows = table.querySelectorAll("tbody tr.league-row");

  headers.forEach((header, index) => {
    if (index === 0) return;
    header.style.cursor = "pointer";
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
    header.setAttribute("aria-label", `Sort by ${header.textContent.trim()}`);

    const handleClick = () => sortTable(index);
    header.addEventListener("click", handleClick);
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    });
  });

  rows.forEach((row) => {
    const teamName = row.querySelector(".league-team").textContent.trim();
    const teamData = LEAGUE_DATA.find((item) => item.name === teamName);

    if (teamData) {
      row.style.cursor = teamData.type === "project" ? "pointer" : "pointer";
      row.setAttribute("role", teamData.type === "project" ? "link" : "button");
      row.setAttribute(
        "aria-label",
        teamData.type === "project"
          ? `Open ${teamName} project on GitHub`
          : `View ${teamName} course details`
      );

      row.addEventListener("click", () => handleRowClick(row, teamName));
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleRowClick(row, teamName);
        }
      });
    }
  });
}
