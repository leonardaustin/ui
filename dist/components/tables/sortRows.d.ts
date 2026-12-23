import type { ResourceColumn } from "./ResourceTable";
export type SortDir = "asc" | "desc";
/**
 * Sort a complete dataset by value.
 * Without a key or accessor, return the original rows unchanged.
 */
export declare function sortRows<T>(rows: T[], columns: ResourceColumn<T>[], key: string | null, dir: SortDir): T[];
