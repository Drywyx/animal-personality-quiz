const searchableFields = ["name", "latin", "group", "habits", "behavior", "physiology", "environment", "funFact"];

export function filterAnimals(animals, { query = "", group = "" } = {}) {
  const term = query.trim().toLocaleLowerCase();
  return animals.filter((animal) => {
    if (group && animal.group !== group) return false;
    if (!term) return true;
    return searchableFields.some((field) => animal[field]?.toLocaleLowerCase().includes(term));
  });
}
