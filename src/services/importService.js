import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { CATALOG } from "../data/catalog";

export const importFromApi = async () => {
  const fallidos = [];

  for (const [slug, category] of Object.entries(CATALOG)) {
    const res = await fetch(`https://pokeapi.co/api/v2/item/${slug}`);
    if (!res.ok) { fallidos.push(slug); continue; }
    const data = await res.json();

    const name =
      data.names?.find((n) => n.language.name === "es")?.name ??
      data.names?.find((n) => n.language.name === "en")?.name ?? slug;
    const effect =
      data.effect_entries?.find((e) => e.language.name === "en")?.short_effect ?? "";

    await setDoc(doc(db, "products", slug), {
      name,
      category,                // la tuya, no la de la API
      image: data.sprites.default,
      cost: data.cost || 100,  // si la API trae 0
      effect,
      stock: 10,
    });
  }
  return fallidos;
};