"use server";

/**
 * Uploads a tuition banner image to ImgBB from the server, keeping the API
 * key (`IMGBB_API` in .env) out of the browser bundle.
 */
export async function uploadTuitionBanner(file: File): Promise<{
  ok: boolean;
  url?: string;
  message?: string;
}> {
  const key = process.env.IMGBB_API;
  if (!key) {
    return {
      ok: false,
      message: "ImgBB API key is missing — set IMGBB_API in .env to upload banners.",
    };
  }

  if (!file || file.size === 0) {
    return { ok: false, message: "Please choose an image to upload." };
  }
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
    return { ok: false, message: "Only PNG, JPG or WEBP images are supported." };
  }

  try {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      return { ok: false, message: "ImgBB upload failed. Please try another image." };
    }

    const json = (await response.json()) as { data?: { url?: string } };
    if (!json.data?.url) {
      return { ok: false, message: "ImgBB upload failed. Please try another image." };
    }

    return { ok: true, url: json.data.url };
  } catch {
    return { ok: false, message: "ImgBB upload failed. Please try another image." };
  }
}