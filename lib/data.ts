/**
 * Data access layer — all DB queries live here.
 * The rest of the app only imports from this file; it never touches the DB directly.
 * That means swapping SQLite for Postgres later is a one-file change.
 */

import { getDb } from "./db";
import { KPI, DictionaryTerm } from "./types";

// ─── helpers ────────────────────────────────────────────────────────────────

function rowToKPI(row: Record<string, unknown>): KPI {
  return {
    id: row.id as string,
    name: row.name as string,
    definition: row.definition as string,
    owner: row.owner as string,
    dataSource: row.data_source as string,
    updateFrequency: row.update_frequency as KPI["updateFrequency"],
    notes: row.notes as string,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

function rowToTerm(row: Record<string, unknown>): DictionaryTerm {
  return {
    id: row.id as string,
    term: row.term as string,
    definition: row.definition as string,
    domain: row.domain as string,
    relatedKPIs: JSON.parse(row.related_kpis as string) as string[],
    notes: row.notes as string,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

// ─── KPIs ────────────────────────────────────────────────────────────────────

export function getKPIs(): KPI[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM kpis ORDER BY name ASC").all() as Record<string, unknown>[];
  return rows.map(rowToKPI);
}

export function getKPI(id: string): KPI | undefined {
  const db = getDb();
  const row = db.prepare("SELECT * FROM kpis WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  return row ? rowToKPI(row) : undefined;
}

export function createKPI(data: Omit<KPI, "id" | "createdAt" | "updatedAt">): KPI {
  const db = getDb();
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  db.prepare(`
    INSERT INTO kpis (id, name, definition, owner, data_source, update_frequency, notes, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, data.name, data.definition, data.owner, data.dataSource, data.updateFrequency, data.notes, now, now);
  return getKPI(id)!;
}

export function updateKPI(id: string, data: Omit<KPI, "id" | "createdAt" | "updatedAt">): KPI | null {
  const db = getDb();
  const now = new Date().toISOString();
  const result = db.prepare(`
    UPDATE kpis
    SET name = ?, definition = ?, owner = ?, data_source = ?, update_frequency = ?, notes = ?, updated_at = ?
    WHERE id = ?
  `).run(data.name, data.definition, data.owner, data.dataSource, data.updateFrequency, data.notes, now, id);
  return result.changes > 0 ? getKPI(id)! : null;
}

export function deleteKPI(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM kpis WHERE id = ?").run(id);
  return result.changes > 0;
}

// ─── Dictionary ───────────────────────────────────────────────────────────────

export function getDictionaryTerms(): DictionaryTerm[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM dictionary_terms ORDER BY term ASC").all() as Record<string, unknown>[];
  return rows.map(rowToTerm);
}

export function getDictionaryTerm(id: string): DictionaryTerm | undefined {
  const db = getDb();
  const row = db.prepare("SELECT * FROM dictionary_terms WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  return row ? rowToTerm(row) : undefined;
}

export function createDictionaryTerm(data: Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt">): DictionaryTerm {
  const db = getDb();
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  db.prepare(`
    INSERT INTO dictionary_terms (id, term, definition, domain, related_kpis, notes, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, data.term, data.definition, data.domain, JSON.stringify(data.relatedKPIs), data.notes, now, now);
  return getDictionaryTerm(id)!;
}

export function updateDictionaryTerm(id: string, data: Omit<DictionaryTerm, "id" | "createdAt" | "updatedAt">): DictionaryTerm | null {
  const db = getDb();
  const now = new Date().toISOString();
  const result = db.prepare(`
    UPDATE dictionary_terms
    SET term = ?, definition = ?, domain = ?, related_kpis = ?, notes = ?, updated_at = ?
    WHERE id = ?
  `).run(data.term, data.definition, data.domain, JSON.stringify(data.relatedKPIs), data.notes, now, id);
  return result.changes > 0 ? getDictionaryTerm(id)! : null;
}

export function deleteDictionaryTerm(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM dictionary_terms WHERE id = ?").run(id);
  return result.changes > 0;
}
