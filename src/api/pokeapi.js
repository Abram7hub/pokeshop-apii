export const getIdFromUrl = (url) => {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
};

export const getArtworkUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const priceFor = (id) => Number(((id % 10) + 1) * 2.5).toFixed(2);

export async function fetchFirst10() {
  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?offset=0&limit=20"
  );
  if (!res.ok) throw new Error("Nie udało się pobrać listy Pokemonów");
  const data = await res.json();
  return data.results.map((p) => {
    const id = getIdFromUrl(p.url);
    return {
      id,
      name: p.name,
      image: getArtworkUrl(id),
      price: Number(priceFor(id)),
    };
  });
}
