import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalizeRasterBands } from "../packages/processing/src/raster-bands";

describe("normalizeRasterBands", () => {
  it("accepts an ordered multi-band comma-separated selection", () => {
    assert.deepEqual(normalizeRasterBands("3, 1", 4), [3, 1]);
  });

  it("accepts a single band number or numeric input", () => {
    assert.deepEqual(normalizeRasterBands("2", 3), [2]);
    assert.deepEqual(normalizeRasterBands(1, 3), [1]);
  });

  it("defaults omitted and blank input to all bands", () => {
    assert.equal(normalizeRasterBands(undefined, 3), undefined);
    assert.equal(normalizeRasterBands("  ", 3), undefined);
  });

  it("rejects empty, malformed, duplicate, zero, negative, and out-of-range selections", () => {
    assert.throws(() => normalizeRasterBands([], 3), /at least one/i);
    assert.throws(() => normalizeRasterBands("1,,2", 3), /at least one/i);
    assert.throws(() => normalizeRasterBands("1.5", 3), /whole numbers/i);
    assert.throws(() => normalizeRasterBands("0", 3), /positive/i);
    assert.throws(() => normalizeRasterBands("-1", 3), /positive/i);
    assert.throws(() => normalizeRasterBands("2,2", 3), /only once/i);
    assert.throws(() => normalizeRasterBands("4", 3), /between 1 and 3/i);
  });
});
