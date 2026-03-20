"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

interface SearchFilterProps {
  placeholder?: string;
  filterLabel?: string;
  filterOptions?: string[];
  filterParam?: string;
}

export default function SearchFilter({
  placeholder = "Search...",
  filterLabel,
  filterOptions,
  filterParam = "domain",
}: SearchFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      return params.toString();
    },
    [searchParams]
  );

  const inputClass =
    "flex-1 min-w-48 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="flex gap-3 flex-wrap">
      <input
        type="text"
        placeholder={placeholder}
        defaultValue={searchParams.get("q") ?? ""}
        onChange={(e) =>
          router.replace(`${pathname}?${createQueryString({ q: e.target.value })}`)
        }
        className={inputClass}
      />
      {filterOptions && filterLabel && (
        <select
          defaultValue={searchParams.get(filterParam) ?? ""}
          onChange={(e) =>
            router.replace(`${pathname}?${createQueryString({ [filterParam]: e.target.value })}`)
          }
          className={inputClass + " flex-none w-auto"}
        >
          <option value="">All {filterLabel}</option>
          {filterOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
