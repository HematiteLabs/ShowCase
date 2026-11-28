import assert from "node:assert/strict";
import test from "node:test";
import { validateProjectInput } from "../lib/project-validation";

const validProject = {
  name: "Atlas Workspace",
  url: "https://example.com",
  description: "A thoughtful digital workspace for complex projects.",
  imageUrl: "https://images.example.com/atlas.jpg",
  sortOrder: 2,
};

test("accepts a complete project with external links", () => {
  const result = validateProjectInput(validProject);
  assert.equal(result.error, undefined);
  assert.equal(result.value?.name, validProject.name);
});

test("accepts uploaded raster images stored as data URLs", () => {
  const result = validateProjectInput({
    ...validProject,
    imageUrl: "data:image/png;base64,aGVsbG8=",
  });
  assert.equal(result.error, undefined);
});

test("rejects missing fields and non-object input", () => {
  assert.ok(validateProjectInput(null).error);
  assert.ok(validateProjectInput({ ...validProject, name: " " }).error);
  assert.ok(validateProjectInput({ ...validProject, imageUrl: "" }).error);
});

test("rejects non-http project and image protocols", () => {
  assert.match(validateProjectInput({ ...validProject, url: "javascript:alert(1)" }).error ?? "", /http or https/);
  assert.match(validateProjectInput({ ...validProject, imageUrl: "javascript:alert(1)" }).error ?? "", /http or https/);
});

test("rejects SVG data URLs and malformed base64", () => {
  assert.match(validateProjectInput({ ...validProject, imageUrl: "data:image/svg+xml;base64,PHN2Zz4=" }).error ?? "", /PNG, JPG, GIF, or WebP/);
  assert.match(validateProjectInput({ ...validProject, imageUrl: "data:image/png;base64,!" }).error ?? "", /PNG, JPG, GIF, or WebP/);
});

test("rejects overlong image data and invalid ordering", () => {
  assert.match(validateProjectInput({ ...validProject, imageUrl: `https://images.example.com/${"a".repeat(2100)}` }).error ?? "", /too long/);
  assert.match(validateProjectInput({ ...validProject, sortOrder: -1 }).error ?? "", /whole number/);
  assert.match(validateProjectInput({ ...validProject, sortOrder: 1.5 }).error ?? "", /whole number/);
});

test("trims saved text and accepts display order zero", () => {
  const result = validateProjectInput({
    ...validProject,
    name: "  Atlas  ",
    description: "  A portfolio entry.  ",
    sortOrder: 0,
  });
  assert.equal(result.value?.name, "Atlas");
  assert.equal(result.value?.description, "A portfolio entry.");
  assert.equal(result.value?.sortOrder, 0);
});
