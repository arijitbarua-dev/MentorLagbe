"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Loader2,
  Mail,
  Phone,
  Save,
  Trash2,
  UserRound,
} from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import {
  fetchProfile,
  updateProfile,
  type ProfileData,
} from "@/lib/actions/profile";
import { uploadProfileAvatar } from "@/lib/actions/upload";

/** Mirrors the server-side cap in `uploadProfileAvatar`. */
const AVATAR_MAX_BYTES = 5 * 1024 * 1024;

type Notice = { kind: "success" | "error"; text: string } | null;

type ProfileFormProps = {
  /** Session snapshot so the form has a first paint before the fetch lands. */
  initialUser: {
    name?: string;
    email?: string;
    image?: string;
  };
};

function initialsOf(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U"
  );
}

export function ProfileForm({ initialUser }: ProfileFormProps) {
  const { refetch } = authClient.useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const [name, setName] = useState(initialUser.name ?? "");
  const [email, setEmail] = useState(initialUser.email ?? "");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState(initialUser.image ?? "");
  const [meta, setMeta] = useState<Pick<ProfileData, "role" | "plan"> | null>(
    null
  );

  // Phone + avatar live on our own user doc, so pull them from the backend.
  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const result = await fetchProfile();
      if (cancelled) return;

      if (result.ok && result.data) {
        setName(result.data.name || "");
        setEmail(result.data.email || "");
        setPhone(result.data.phone || "");
        setImage(result.data.image || "");
        setMeta({ role: result.data.role, plan: result.data.plan });
      } else if (!result.ok) {
        setNotice({ kind: "error", text: result.message ?? "Failed to load your profile." });
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleFile(file?: File) {
    if (!file) return;

    if (file.size > AVATAR_MAX_BYTES) {
      setNotice({ kind: "error", text: "Please pick an image smaller than 5MB." });
      return;
    }
    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
      setNotice({ kind: "error", text: "Only PNG, JPG or WEBP images are supported." });
      return;
    }

    setUploading(true);
    setNotice(null);
    const result = await uploadProfileAvatar(file);
    setUploading(false);

    if (!result.ok || !result.url) {
      setNotice({ kind: "error", text: result.message ?? "Upload failed. Please try again." });
      return;
    }

    setImage(result.url);
    setNotice({ kind: "success", text: "Photo uploaded — click Save changes to apply it." });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || uploading) return;

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setNotice({ kind: "error", text: "Please enter your full name (at least 2 characters)." });
      return;
    }

    setSaving(true);
    setNotice(null);

    const result = await updateProfile({
      name: trimmedName,
      phone: phone.trim(),
      image: image.trim(),
    });
    setSaving(false);

    if (!result.ok) {
      setNotice({ kind: "error", text: result.message ?? "Failed to update your profile." });
      return;
    }

    setNotice({ kind: "success", text: "Profile updated successfully." });
    if (result.data) {
      setPhone(result.data.phone);
      setImage(result.data.image);
      setMeta({ role: result.data.role, plan: result.data.plan });
    }

    // Refresh the shared session so the navbar/dashboard show the new
    // name + avatar right away.
    try {
      await refetch();
    } catch {
      // Session refresh is best-effort; the save already succeeded.
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8">
        <div className="flex items-center gap-4">
          <Skeleton className="size-20 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <div className="mt-6 space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8"
    >
      {/* Avatar + photo actions */}
      <div className="flex flex-wrap items-center gap-5">
        <div className="relative">
          <span className="flex size-20 items-center justify-center overflow-hidden rounded-full bg-[#0b3d2c] text-xl font-bold text-white ring-4 ring-[#eef7f3]">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt={name || "Profile photo"}
                className="size-full object-cover"
              />
            ) : (
              initialsOf(name)
            )}
          </span>

          {uploading && (
            <span className="absolute inset-0 flex size-20 items-center justify-center rounded-full bg-black/50 text-white">
              <Loader2 className="size-5 animate-spin" />
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#dbe1ea] bg-white px-3.5 text-sm font-semibold text-[#344054] transition-colors hover:bg-[#f6f8fc] disabled:pointer-events-none disabled:opacity-60"
          >
            <Camera className="size-4" />
            {uploading ? "Uploading…" : image ? "Change photo" : "Upload photo"}
          </button>

          {image && (
            <button
              type="button"
              onClick={() => {
                setImage("");
                setNotice({ kind: "success", text: "Photo removed — click Save changes to apply it." });
              }}
              disabled={uploading}
              className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#b42318] transition-colors hover:bg-[#fef3f2] disabled:pointer-events-none disabled:opacity-60"
            >
              <Trash2 className="size-4" />
              Remove
            </button>
          )}

          <p className="w-full text-xs text-[#8993a5]">
            PNG, JPG or WEBP — up to 5MB. Hosted on ImgBB.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => {
            void handleFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>

      {/* Notice */}
      {notice && (
        <p
          role="status"
          className={`mt-5 rounded-lg px-3.5 py-2.5 text-sm ${
            notice.kind === "success"
              ? "bg-[#ecfdf3] text-[#027a48]"
              : "bg-[#fef3f2] text-[#b42318]"
          }`}
        >
          {notice.text}
        </p>
      )}

      {/* Fields */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#344054]">
            <UserRound className="size-4 text-[#98a2b3]" />
            Full name
          </span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            minLength={2}
            maxLength={80}
            placeholder="Your full name"
            className="h-11 w-full rounded-lg border border-[#dbe1ea] bg-white px-3.5 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c]/40 focus:ring-2 focus:ring-[#0b3d2c]/10"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#344054]">
            <Phone className="size-4 text-[#98a2b3]" />
            Phone number
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            maxLength={20}
            placeholder="+880 1XXX XXXXXX"
            className="h-11 w-full rounded-lg border border-[#dbe1ea] bg-white px-3.5 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0b3d2c]/40 focus:ring-2 focus:ring-[#0b3d2c]/10"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#344054]">
            <Mail className="size-4 text-[#98a2b3]" />
            Email address
          </span>
          <input
            type="email"
            value={email}
            readOnly
            disabled
            className="h-11 w-full cursor-not-allowed rounded-lg border border-[#eef1f6] bg-[#f6f8fc] px-3.5 text-sm text-[#667085] outline-none"
          />
          <span className="mt-1.5 block text-xs text-[#8993a5]">
            Contact support to change your email address.
          </span>
        </label>
      </div>

      {/* Read-only account info */}
      {meta && (
        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-[#eef7f3] px-3 py-1 font-semibold text-[#0f7a5f] capitalize">
            {meta.role}
          </span>
          <span className="rounded-full bg-[#fff7ed] px-3 py-1 font-semibold text-[#9a3412]">
            {meta.plan} plan
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="mt-7 flex items-center justify-end gap-3 border-t border-[#eef1f6] pt-5">
        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0b3d2c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f7a5f] disabled:pointer-events-none disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
