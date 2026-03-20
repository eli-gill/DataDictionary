/**
 * GraphQL API — /api/graphql
 *
 * What is GraphQL?
 *   REST APIs expose fixed endpoints (/api/kpis, /api/kpis/:id).
 *   The client always gets back the full object, even if it only needs 2 fields.
 *
 *   GraphQL is a query language where the CLIENT specifies exactly what it wants:
 *
 *     query {
 *       kpis(search: "revenue") {
 *         name
 *         owner
 *       }
 *     }
 *
 *   One endpoint (/api/graphql), unlimited flexibility.
 *   This is how Meta, GitHub, Shopify, and most large API platforms work today.
 *
 * We keep both REST and GraphQL running in parallel — they share the same
 * data access layer (lib/data.ts), so there's no duplication of business logic.
 *
 * Try it: visit /api/graphql in your browser for the interactive playground.
 */

import { createYoga, createSchema } from "graphql-yoga";
import type { KPI } from "@/lib/types";
import {
  getKPIs,
  getKPI,
  createKPI,
  updateKPI,
  deleteKPI,
  getDictionaryTerms,
  getDictionaryTerm,
  createDictionaryTerm,
  updateDictionaryTerm,
  deleteDictionaryTerm,
} from "@/lib/data";

const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type KPI {
      id: ID!
      name: String!
      definition: String!
      owner: String!
      dataSource: String!
      updateFrequency: String!
      notes: String!
      createdAt: String!
      updatedAt: String!
    }

    type DictionaryTerm {
      id: ID!
      term: String!
      definition: String!
      domain: String!
      relatedKPIs: [String!]!
      notes: String!
      createdAt: String!
      updatedAt: String!
    }

    input KPIInput {
      name: String!
      definition: String!
      owner: String
      dataSource: String
      updateFrequency: String
      notes: String
    }

    input DictionaryTermInput {
      term: String!
      definition: String!
      domain: String
      relatedKPIs: [String!]
      notes: String
    }

    type Query {
      kpis(search: String, owner: String): [KPI!]!
      kpi(id: ID!): KPI
      dictionaryTerms(search: String, domain: String): [DictionaryTerm!]!
      dictionaryTerm(id: ID!): DictionaryTerm
    }

    type Mutation {
      createKPI(input: KPIInput!): KPI!
      updateKPI(id: ID!, input: KPIInput!): KPI
      deleteKPI(id: ID!): Boolean!

      createDictionaryTerm(input: DictionaryTermInput!): DictionaryTerm!
      updateDictionaryTerm(id: ID!, input: DictionaryTermInput!): DictionaryTerm
      deleteDictionaryTerm(id: ID!): Boolean!
    }
  `,

  resolvers: {
    Query: {
      kpis(_: unknown, { search, owner }: { search?: string; owner?: string }) {
        let items = getKPIs();
        if (search) {
          const q = search.toLowerCase();
          items = items.filter(
            (k) =>
              k.name.toLowerCase().includes(q) ||
              k.definition.toLowerCase().includes(q) ||
              k.owner.toLowerCase().includes(q)
          );
        }
        if (owner) items = items.filter((k) => k.owner === owner);
        return items;
      },
      kpi(_: unknown, { id }: { id: string }) {
        return getKPI(id) ?? null;
      },
      dictionaryTerms(_: unknown, { search, domain }: { search?: string; domain?: string }) {
        let items = getDictionaryTerms();
        if (search) {
          const q = search.toLowerCase();
          items = items.filter(
            (t) =>
              t.term.toLowerCase().includes(q) ||
              t.definition.toLowerCase().includes(q) ||
              t.domain.toLowerCase().includes(q)
          );
        }
        if (domain) items = items.filter((t) => t.domain === domain);
        return items;
      },
      dictionaryTerm(_: unknown, { id }: { id: string }) {
        return getDictionaryTerm(id) ?? null;
      },
    },

    Mutation: {
      createKPI(_: unknown, { input }: { input: Parameters<typeof createKPI>[0] }) {
        return createKPI({
          name: input.name,
          definition: input.definition,
          owner: input.owner ?? "",
          dataSource: input.dataSource ?? "",
          updateFrequency: (input.updateFrequency as KPI["updateFrequency"]) ?? "Monthly",
          notes: input.notes ?? "",
        });
      },
      updateKPI(_: unknown, { id, input }: { id: string; input: Parameters<typeof createKPI>[0] }) {
        return updateKPI(id, {
          name: input.name,
          definition: input.definition,
          owner: input.owner ?? "",
          dataSource: input.dataSource ?? "",
          updateFrequency: (input.updateFrequency as KPI["updateFrequency"]) ?? "Monthly",
          notes: input.notes ?? "",
        });
      },
      deleteKPI(_: unknown, { id }: { id: string }) {
        return deleteKPI(id);
      },
      createDictionaryTerm(_: unknown, { input }: { input: Parameters<typeof createDictionaryTerm>[0] }) {
        return createDictionaryTerm({
          term: input.term,
          definition: input.definition,
          domain: input.domain ?? "",
          relatedKPIs: input.relatedKPIs ?? [],
          notes: input.notes ?? "",
        });
      },
      updateDictionaryTerm(
        _: unknown,
        { id, input }: { id: string; input: Parameters<typeof createDictionaryTerm>[0] }
      ) {
        return updateDictionaryTerm(id, {
          term: input.term,
          definition: input.definition,
          domain: input.domain ?? "",
          relatedKPIs: input.relatedKPIs ?? [],
          notes: input.notes ?? "",
        });
      },
      deleteDictionaryTerm(_: unknown, { id }: { id: string }) {
        return deleteDictionaryTerm(id);
      },
    },
  },
});

const yoga = createYoga({
  schema,
  graphqlEndpoint: "/api/graphql",
});

// graphql-yoga works as a standard fetch handler — pass requests straight through
export async function GET(request: Request) {
  return yoga.fetch(request);
}

export async function POST(request: Request) {
  return yoga.fetch(request);
}
