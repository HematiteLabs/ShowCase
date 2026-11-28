/**
 * Read a locally selected image and create a compact raster data URL for PostgreSQL.
 * No Blob store or filesystem writes are required. All processing happens in the browser.
 */
export type ImagePurpose = "logo" | "project";

const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const MAX_SOURCE_BYTES = 10 * 1024 * 1024;
const WEBP_QUALITIES = [0.86, 0.77, 0.67, 0.56, 0.43];

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("The selected image could not be read."));
    };
    reader.onerror = () => reject(new Error("The selected image could not be read."));
    reader.readAsDataURL(file);
  });
}

function decodeImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("This file is not a readable image. Please use JPG, PNG, WebP or GIF."));
    image.src = source;
  });
}

/**
 * Optimizes images before their data URLs are saved to Neon.
 * The public site serves these from database content, not from Vercel's temporary filesystem.
 */
export async function prepareImageForDatabase(file: File, purpose: ImagePurpose): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type.toLowerCase())) {
    throw new Error("Choose a JPG, PNG, WebP or GIF image. Convert HEIC images first.");
  }
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error("Choose an image smaller than 10 MB. It will be optimized automatically.");
  }

  const source = await readAsDataUrl(file);
  const image = await decodeImage(source);
  if (!image.naturalWidth || !image.naturalHeight) {
    throw new Error("The image has invalid dimensions.");
  }

  // Keep the database and Next.js responses lean, particularly on mobile.
  const maxEncodedLength = purpose === "logo" ? 280_000 : 650_000;
  const dimensions = purpose === "logo"
    ? [640, 520, 440, 360, 280]
    : [1400, 1200, 1000, 800, 640];
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) throw new Error("Image processing is unavailable in this browser.");

  for (const maxDimension of dimensions) {
    const ratio = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
    canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of WEBP_QUALITIES) {
      const encoded = canvas.toDataURL("image/webp", quality);
      if (encoded.startsWith("data:image/webp;base64,") && encoded.length <= maxEncodedLength) {
        return encoded;
      }
    }

    // Safari and older browsers can fall back to PNG if they cannot encode WebP.
    const png = canvas.toDataURL("image/png");
    if (png.startsWith("data:image/png;base64,") && png.length <= maxEncodedLength) return png;
  }

  throw new Error("This picture is too detailed to store efficiently. Try a smaller image.");
}
