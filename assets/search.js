const searchInput = document.getElementById("publication-search");
const clearSearch = document.querySelector(".search-box button");
const records = [...document.querySelectorAll(".citation")];
const yearHeadings = document.querySelectorAll(".listing > h3[id]");
const searchStatus = document.querySelector(".search-info");

function filterPublications() {
  const query = searchInput.value.trim().normalize("NFKC").toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  let found = 0;
  for (const record of records) {
    const text = record.textContent.normalize("NFKC").toLowerCase();
    record.hidden = !terms.every(term => text.includes(term));
    if (!record.hidden) found++;
  }
  for (const heading of yearHeadings) {
    let record = heading.nextElementSibling;
    while (record?.matches(".citation") && record.hidden) record = record.nextElementSibling;
    heading.hidden = !record?.matches(".citation");
  }
  const message = found ? searchStatus.dataset.count : searchStatus.dataset.empty;
  searchStatus.textContent = query ? message.replace("{found}", found).replace("{total}", records.length) : "";
  clearSearch.disabled = !searchInput.value;
}

function updateSearch() {
  const url = new URL(window.location.href);
  if (searchInput.value) url.searchParams.set("search", searchInput.value);
  else url.searchParams.delete("search");
  window.history.replaceState(null, "", url);
  filterPublications();
}

searchInput.value = new URLSearchParams(window.location.search).get("search") || "";
filterPublications();
searchInput.addEventListener("input", updateSearch);
clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  updateSearch();
  searchInput.focus();
});
