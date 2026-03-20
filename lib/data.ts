import fs from "fs";
import path from "path";
import { KPI, DictionaryTerm } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const KPIS_FILE = path.join(DATA_DIR, "kpis.json");
const DICTIONARY_FILE = path.join(DATA_DIR, "dictionary.json");

function readFile<T>(filePath: string): T[] {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content) as T[];
}

function writeFile<T>(filePath: string, data: T[]): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// KPIs
export function getKPIs(): KPI[] {
  return readFile<KPI>(KPIS_FILE);
}

export function getKPI(id: string): KPI | undefined {
  return getKPIs().find((k) => k.id === id);
}

export function createKPI(data: Omit<KPI, "id" | "createdAt" | "updatedAt">): KPI {
  const kpis = getKPIs();
  const now = new Date().toISOString();
  const kpi: KPI = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  writeFile(KPIS_FILE, [...kpis, kpi]);
  return kpi;
}

export function updateKPI(id: string, data: Omit<KPI, "id" | "createdAt" | "updatedAt">): KPI | null {
  const kpis = getKPIs();
  const index = kpis.findIndex((k) => k.id === id);
  if (index === -1) return null;
  const updated: KPI = {
    ...kpis[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  kpis[index] = updated;
  writeFile(KPIS_FILE, kpis);
  return updated;
}

export function deleteKPI(id: string): boolean {
  const kpis = getKPIs();
  const filtered = kpis.filter((k) => k.id !== id);
  if (filtered.length === kpis.length) return false;
  writeFile(KPIS_FILE, filtered);
  return true;
}

// Dictionary
export function getDictionaryTerms(): DictionaryTerm[] {
  return readFile<DictionaryTerm>(DICTIONARY_FILE);
}

export function getDictionaryTerm(id: string): DictionaryTerm | undefined {
  return getDictionaryTerms().find((t) => t.id === id);
}

export function createDictionaryTerm(
  data: Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt">
): DictionaryTerm {
  const terms = getDictionaryTerms();
  const now = new Date().toISOString();
  const term: DictionaryTerm = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  writeFile(DICTIONARY_FILE, [...terms, term]);
  return term;
}

export function updateDictionaryTerm(
  id: string,
  data: Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt">
): DictionaryTerm | null {
  const terms = getDictionaryTerms();
  const index = terms.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const updated: DictionaryTerm = {
    ...terms[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  terms[index] = updated;
  writeFile(DICTIONARY_FILE, terms);
  return updated;
}

export function deleteDictionaryTerm(id: string): boolean {
  const terms = getDictionaryTerms();
  const filtered = terms.filter((t) => t.id !== id);
  if (filtered.length === terms.length) return false;
  writeFile(DICTIONARY_FILE, filtered);
  return true;
}
