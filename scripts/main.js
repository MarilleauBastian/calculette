(() => {
  // Gestion de la modal permettant de changer le thème
  var boutonModalChangerTheme = document.querySelector(
    ".bouton-modal-changer-theme"
  );
  boutonModalChangerTheme.addEventListener("click", OuvrirModalChangerTheme);
  function OuvrirModalChangerTheme() {
    var modal = document.querySelector(".modal");
    if (modal.classList.contains("visible")) {
      modal.classList.remove("visible");
    } else {
      modal.classList.add("visible");
    }
  }

  var fermer = document.querySelector(".bouton-fermer");
  fermer.addEventListener("click", OuvrirModalChangerTheme);

  // Gestion du changement du thème
  var boutonsAffecterTheme = document.querySelectorAll(".boutons-theme button");
  boutonsAffecterTheme.forEach((boutonAffecterTheme) => {
    boutonAffecterTheme.addEventListener("click", ChangerTheme);
  });
  function ChangerTheme(event) {
    var boutonClass = event.target.classList;
    var body = document.querySelector("body");
    body.classList = boutonClass;
  }

  // Gestion des boutons de la calculette
  var pad = document.querySelector(".calculette-boutons");
  var ligne1 = document.querySelector(".calculette-ecran-ligne1");

  var ligne2 = document.querySelector(".calculette-ecran-ligne2");
  var calc = "";
  pad.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const key = btn.textContent.trim();

    if (/^[0-9]$/.test(key)) {
      ligne1.textContent += key;
      calc += key;
    } else if (key === "+") {
      console.log("addition");
      calc += "+";
      ligne1.textContent = calc;
    } else if (key === "-") {
      console.log("soustraction");
      calc += "-";
      ligne1.textContent = calc;
    } else if (key === "X") {
      console.log("multiplication");
      calc += "*";
      ligne1.textContent = calc;
    } else if (key === "/") {
      console.log("division");
      calc += "/";
      ligne1.textContent = calc;
    } else if (key === "AC") {
      ligne1.textContent = "";
      ligne2.textContent = "";
      calc = "";
    } else if (key === "=") {
      console.log("calcul");
      try {
        const result = eval(calc);
        ligne2.textContent = result;
        calc = result.toString();
      } catch {
        ligne2.textContent = "Erreur";
      }
    } else if (key === ",") {
      calc += ".";
      ligne1.textContent = calc;
    } else if (key === "%") {
      try {
        const result = eval(calc) / 100;
        ligne2.textContent = result;
        calc = result.toString();
      } catch {
        ligne2.textContent = "Erreur";
      }
    } else {
      console.log("Opération non définie");
    }
  });
})();
