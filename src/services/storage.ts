import { Preferences } from '@capacitor/preferences';

export interface KeyValuePair {
  chave: string;
  valor: string;
}

const STORAGE_KEY = 'kv_data';

export async function getAllPairs(): Promise<KeyValuePair[]> {
  const { value } = await Preferences.get({ key: STORAGE_KEY });
  if (!value) return [];
  try {
    return JSON.parse(value) as KeyValuePair[];
  } catch {
    return [];
  }
}

export async function savePair(pair: KeyValuePair): Promise<void> {
  const pairs = await getAllPairs();
  const index = pairs.findIndex((p) => p.chave === pair.chave);
  if (index >= 0) {
    pairs[index] = pair;
  } else {
    pairs.push(pair);
  }
  await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(pairs) });
}

export async function deletePair(chave: string): Promise<void> {
  const pairs = await getAllPairs();
  const filtered = pairs.filter((p) => p.chave !== chave);
  await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(filtered) });
}

export async function clearAllPairs(): Promise<void> {
  await Preferences.remove({ key: STORAGE_KEY });
}

export async function getPair(chave: string): Promise<KeyValuePair | undefined> {
  const pairs = await getAllPairs();
  return pairs.find((p) => p.chave === chave);
}
