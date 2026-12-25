import { describe, expect, it } from "vitest";
import {
  getCanvasBackingSize,
  shouldRenderFrame,
  shouldUploadVideoFrame,
} from "./webglRenderer";

describe("getCanvasBackingSize", () => {
  it("caps a high-density display at the profile limit", () => {
    expect(getCanvasBackingSize(1280, 720, 2, 1.5)).toEqual({
      width: 1920,
      height: 1080,
      pixelRatio: 1.5,
    });
  });

  it("keeps lite rendering at one backing pixel per CSS pixel", () => {
    expect(getCanvasBackingSize(1024, 768, 2, 1)).toEqual({
      width: 1024,
      height: 768,
      pixelRatio: 1,
    });
  });

  it("protects against invalid or zero dimensions", () => {
    expect(getCanvasBackingSize(0, 0, Number.NaN, 1.5)).toEqual({
      width: 1,
      height: 1,
      pixelRatio: 1,
    });
  });
});

describe("shouldRenderFrame", () => {
  it("always permits the initial frame", () => {
    expect(shouldRenderFrame(10, 0, 1000 / 30)).toBe(true);
  });

  it("holds a frame until the profile interval elapses", () => {
    expect(shouldRenderFrame(20, 10, 1000 / 60)).toBe(false);
    expect(shouldRenderFrame(27, 10, 1000 / 60)).toBe(true);
  });
});

describe("shouldUploadVideoFrame", () => {
  it("uploads the first decoded frame", () => {
    expect(shouldUploadVideoFrame(0, -1)).toBe(true);
  });

  it("skips duplicate 60 fps samples of the same 24 fps frame", () => {
    expect(shouldUploadVideoFrame(0.01, 0)).toBe(false);
    expect(shouldUploadVideoFrame(1 / 60, 0)).toBe(false);
  });

  it("uploads again once a 24 fps frame interval has elapsed", () => {
    expect(shouldUploadVideoFrame(1 / 24, 0)).toBe(true);
  });

  it("uploads after the source video loops back to the start", () => {
    expect(shouldUploadVideoFrame(0.02, 6.0)).toBe(true);
  });
});
