"use server";

const API_BASE =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:5000";

const PUBLIC_API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type UploadResult = {
  ok: boolean;
  url?: string;
  message?: string;
};

/**
 * Shared server-side image uploader. Tries ImgBB first (keeping `IMGBB_API`
 * out of the browser bundle) and falls back to the Express/MongoDB `/uploads`
 * endpoint if ImgBB rejects or is unavailable.
 */
async function uploadImageFile(file: File): Promise<UploadResult> {
  if (!file || file.size === 0) {
    return { ok: false, message: "Please choose an image to upload." };
  }
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
    return { ok: false, message: "Only PNG, JPG or WEBP images are supported." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { ok: false, message: "Please pick an image smaller than 5MB." };
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const key = process.env.IMGBB_API;

  if (key) {
    try {
      const params = new URLSearchParams({ key, image: base64 });
      const response = await fetch("https://api.imgbb.com/1/upload", {
        method: "POST",
        body: params,
      });

      if (response.ok) {
        const json = (await response.json()) as { data?: { url?: string } };
        if (json.data?.url) {
          return { ok: true, url: json.data.url };
        }
      }
    } catch {
      // Fall through to backend storage fallback.
    }
  }

  // Fallback: store in MongoDB via mentorlagbe-server so upload never fails if ImgBB errors.
  try {
    const fallbackRes = await fetch(`${API_BASE}/uploads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mimeType: file.type, base64 }),
      cache: "no-store",
    });

    const json = (await fallbackRes.json()) as {
      ok?: boolean;
      url?: string;
      message?: string;
    };

    if (fallbackRes.ok && json.ok && json.url) {
      const url = json.url.replace("http://127.0.0.1:5000", PUBLIC_API_BASE);
      return { ok: true, url };
    }

    return {
      ok: false,
      message: json.message ?? "Upload failed. Please try another image.",
    };
  } catch {
    return {
      ok: false,
      message: "Upload failed. Make sure mentorlagbe-server is running.",
    };
  }
}

/** Uploads a tuition banner image and returns the hosted URL. */
export async function uploadTuitionBanner(file: File): Promise<UploadResult> {
  return uploadImageFile(file);
}

/** Uploads the profile avatar/photo and returns the hosted URL. */
export async function uploadProfileAvatar(file: File): Promise<UploadResult> {
  return uploadImageFile(file);
}
