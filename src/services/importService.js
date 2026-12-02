import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { CATALOG } from "../data/catalog";

const CONCURRENCY_LIMIT = 6;

const getItemName = (names = [], fallbackSlug) => {
  return (
    names.find((n) => n.language?.name === "es")?.name ??
    names.find((n) => n.language?.name === "en")?.name ??
    fallbackSlug
  );
};

const getItemEffect = (data) => {
  const esFlavor = data.flavor_text_entries?.find(
    (entry) => entry.language?.name === "es"
  )?.text;

  if (esFlavor) {
    return esFlavor.replace(/[\n\r\f]+/g, " ").replace(/\s+/g, " ").trim();
  }

  const enEffect = data.effect_entries?.find(
    (entry) => entry.language?.name === "en"
  )?.short_effect;

  return enEffect ? enEffect.trim() : "";
};

const importSingleItem = async ([slug, category]) => {
  const res = await fetch(`https://pokeapi.co/api/v2/item/${slug}`);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} en ${slug}`);
  }

  const data = await res.json();

  const product = {
    name: getItemName(data.names, slug),
    category,
    image: data.sprites?.default ?? "",
    // El endpoint actual no expone el precio; se define o edita después en Firestore
    cost: 1000,
    effect: getItemEffect(data),
    stock: 10,
  };

  await setDoc(doc(db, "products", slug), product, { merge: true });
};

export const importFromApi = async () => {
  const entries = Object.entries(CATALOG);
  const failedSlugs = [];

  for (let i = 0; i < entries.length; i += CONCURRENCY_LIMIT) {
    const batch = entries.slice(i, i + CONCURRENCY_LIMIT);

    const results = await Promise.allSettled(
      batch.map((entry) => importSingleItem(entry))
    );

    results.forEach((result, idx) => {
      if (result.status === "rejected") {
        const slug = batch[idx][0];
        console.error(`Error importando ${slug}:`, result.reason);
        failedSlugs.push(slug);
      }
    });
  }

  return failedSlugs;
};