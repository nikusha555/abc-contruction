/**
 * A JSON-serialisable value.
 * Deliberately non-recursive: TypeORM's FindOptionsWhere/DeepPartial types cannot resolve
 * self-referential JSON types (TS2589).
 */
export type JsonValue = string | number | boolean | null | unknown[] | { [key: string]: unknown };
