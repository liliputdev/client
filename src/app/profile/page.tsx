
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import api from "@/lib/api";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  ArrowLeft,
  Save,
  Loader2,
  LogOut,
  Camera,
} from "lucide-react";

type Profile = {
  id: string;
  name: string;
  email: string;
  role: string;
  phoneNumber?: string;
  image?: string;
  isBlocked: boolean;
  createdAt?: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/users/me");
      const user = response.data.user as Profile;

      setProfile(user);
      setName(user.name || "");
      setPhoneNumber(user.phoneNumber || "");
    } catch (err: unknown) {
      const status = (
        err as { response?: { status?: number } }
      ).response?.status;

      if (status === 401) {
        router.replace("/signin");
        return;
      }

      setError("Unable to load your profile. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^\+?[0-9\s()-]{7,20}$/.test(phoneNumber.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.patch("/api/users/me", {
        name: name.trim(),
        phoneNumber: phoneNumber.trim(),
      });

      setProfile(response.data.user as Profile);
      setMessage("Your profile has been updated successfully.");
    } catch (err: unknown) {
      const apiError = err as {
        response?: { data?: { message?: string }; status?: number };
      };

      if (apiError.response?.status === 401) {
        router.replace("/signin");
        return;
      }

      setError(
        apiError.response?.data?.message || "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setMessage("");
    setError("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WebP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("image", file);

      const response = await api.post(
        "/api/uploads/profile-image",
        formData
      );

      const imageUrl = response.data.image.url;

      setProfile((previous) =>
        previous ? { ...previous, image: imageUrl } : previous
      );

      setMessage("Profile image updated successfully.");
    } catch (err: unknown) {
      const apiError = err as {
        response?: { data?: { message?: string }; status?: number };
      };

      if (apiError.response?.status === 401) {
        router.replace("/signin");
        return;
      }

      setError(
        apiError.response?.data?.message ||
          "Unable to upload your profile image."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } finally {
      router.replace("/signin");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FC]">
        <Loader2 className="h-8 w-8 animate-spin text-[#1765D1]" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] text-slate-800">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-bold text-[#1765D1]">
             Personal account information
          </Link>

          <div className="flex items-center gap-5 text-sm font-medium">
            <Link
              href={profile?.role === "admin" ? "/admin" : "/dashboard"}
              className="text-slate-600 hover:text-blue-600"
            >
              Go to Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-600 hover:text-red-600"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 py-10">
        <Link
          href={profile?.role === "admin" ? "/admin" : "/dashboard"}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold tracking-wider text-blue-600">
            ACCOUNT SETTINGS
          </p>
          <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
          <p className="mt-2 text-slate-500">
            View and update your personal account information.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0">
              {profile?.image ? (
                <img
                  src={profile.image}
                  alt="Profile"
                  className="h-20 w-20 rounded-full border border-slate-200 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <UserRound size={34} />
                </div>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                aria-label="Change profile image"
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#1765D1] text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {uploading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Camera size={15} />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {profile?.name}
              </h2>
              <p className="mt-1 text-sm capitalize text-slate-500">
                {profile?.role} account
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="mt-2 text-sm font-semibold text-blue-600 hover:text-blue-800 disabled:opacity-60"
              >
                {uploading ? "Uploading..." : "Change profile photo"}
              </button>
              <p className="mt-1 text-xs text-slate-400">
                JPG, PNG or WebP. Maximum 5 MB.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6 p-6">
            {message && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                {message}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>
              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={100}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="phoneNumber"
                  type="tel"
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  maxLength={20}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="+880 1XXXXXXXXX"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  value={profile?.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-slate-500"
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Your registered email address cannot be changed here.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-slate-500">
                  <ShieldCheck size={17} />
                  <span className="text-xs font-semibold uppercase">
                    Account Role
                  </span>
                </div>
                <p className="font-semibold capitalize text-slate-800">
                  {profile?.role}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-slate-500">
                  <CalendarDays size={17} />
                  <span className="text-xs font-semibold uppercase">
                    Member Since
                  </span>
                </div>
                <p className="font-semibold text-slate-800">
                  {profile?.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString(
                        "en-BD",
                        { month: "long", year: "numeric" }
                      )
                    : "Not available"}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving || uploading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1765D1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
