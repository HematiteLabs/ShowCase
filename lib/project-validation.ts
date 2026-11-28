import type { ProjectCategory } from "./site-copy";

export type ValidatedProject = {
  name: string;
  url: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  category: ProjectCategory;
};

const DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateProjectInput(
  input: unknown,
): { value?: ValidatedProject; error?: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Project details are required." };
  }

  const record = input as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const url = typeof record.url === "string" ? record.url.trim() : "";
  const description = typeof record.description === "string" ? record.description.trim() : "";
  const imageUrl = typeof record.imageUrl === "string" ? record.imageUrl.trim() : "";
  const sortOrder = typeof record.sortOrder === "number" ? record.sortOrder : Number(record.sortOrder);
  const rawCategory = typeof record.category === "string" ? record.category.trim() : "client";

  if (!name || name.length > 140) {
    return { error: "Enter a project name (up to 140 characters)." };
  }

  if (!url || url.length > 2000 || !isHttpUrl(url)) {
    return { error: "Enter a valid project URL starting with http or https." };
  }

  if (!description || description.length > 6000) {
    return { error: "Enter a project description (up to 6,000 characters)." };
  }

  if (!imageUrl) {
    return { error: "Provide a project image URL or upload an image." };
  }

  if (imageUrl.startsWith("data:")) {
    if (!DATA_IMAGE_RE.test(imageUrl)) {
      return { error: "Uploaded images must be PNG, JPG, GIF, or WebP." };
    }
    if (imageUrl.length > 3_000_000) {
      return { error: "Uploaded image is too large." };
    }
  } else {
    if (imageUrl.length > 2000) {
      return { error: "Image URL is too long." };
    }
    if (!isHttpUrl(imageUrl)) {
      return { error: "Image URL must start with http or https." };
    }
  }

  if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 100_000) {
    return { error: "Display order must be a whole number (0 or greater)." };
  }

  if (rawCategory !== "client" && rawCategory !== "own") {
    return { error: "Project type must be either client work or personal project." };
  }

  return {
    value: {
      name,
      url,
      description,
      imageUrl,
      sortOrder,
      category: rawCategory,
    },
  };
}
