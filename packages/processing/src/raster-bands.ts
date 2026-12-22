export type RasterBandSelection = number | string | readonly number[] | null | undefined;

/**
 * Normalize a user/API band selection to ordered, unique, 1-based band numbers.
 * An omitted or blank string means all bands; an explicitly empty list is invalid.
 */
export function normalizeRasterBands(
  selection: RasterBandSelection,
  bandCount?: number | null,
): number[] | undefined {
  if (selection == null || (typeof selection === "string" && selection.trim() === "")) {
    return undefined;
  }

  const values =
    typeof selection === "number"
      ? [selection]
      : typeof selection === "string"
        ? selection.split(",").map((value) => value.trim())
        : [...selection];

  if (values.length === 0 || values.some((value) => value === "")) {
    throw new Error("Select at least one raster band.");
  }

  const bands = values.map(Number);
  if (bands.some((band) => !Number.isInteger(band) || band < 1)) {
    throw new Error("Bands must be positive, 1-based whole numbers separated by commas.");
  }
  if (bandCount != null && bands.some((band) => band > bandCount)) {
    throw new Error(`Band numbers must be between 1 and ${bandCount}.`);
  }
  if (new Set(bands).size !== bands.length) {
    throw new Error("Each raster band may be selected only once.");
  }
  return bands;
}
