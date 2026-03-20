export type UpdateFrequency =
  | "Real-time"
  | "Daily"
  | "Weekly"
  | "Monthly"
  | "Quarterly"
  | "Annually"
  | "Ad hoc";

export interface KPI {
  id: string;
  name: string;
  definition: string;
  owner: string;
  dataSource: string;
  updateFrequency: UpdateFrequency;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface DictionaryTerm {
  id: string;
  term: string;
  definition: string;
  domain: string;
  relatedKPIs: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}
