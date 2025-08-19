document.getElementById("searchButton").addEventListener("click", buscarPaises);

document.getElementById("searchInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    buscarPaises();
  }
});

async function buscarPaises() {
  const query = document.getElementById("searchInput").value.trim();
  const resultsContainer = document.getElementById("results");
  const status = document.getElementById("status");

  resultsContainer.innerHTML = "";
  status.textContent = "";

  if (!query) {
    status.textContent = "Digite um país para buscar.";
    return;
  }

  status.textContent = "Buscando país(es)...";

  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`);
    const data = await response.json();

    if (!data || data.status === 404 || data.length === 0) {
      status.textContent = "";
      resultsContainer.innerHTML = '<div class="no-results">Nenhum país encontrado.</div>';
      return;
    }

    status.textContent = "";

    data.forEach(country => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${country.flags.svg}" alt="Bandeira de ${country.name.common}" />
        <h3>${country.name.common}</h3>
        <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
        <p><strong>Região:</strong> ${country.region}</p>
        <p><strong>População:</strong> ${country.population.toLocaleString()}</p>
      `;

      resultsContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Erro ao buscar país:", error);
    status.textContent = "Erro ao buscar país. Tente novamente.";
  }
}
