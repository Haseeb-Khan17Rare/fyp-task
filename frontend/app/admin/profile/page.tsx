"use client";

import React, { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import API_URL from "@/config/api";

interface Profile {
  id: number;
  user_id: number;
  bio: string;
  profile_picture: string;
  address: string;
}

interface ProfileFormData {
  user_id: string;
  bio: string;
  profile_picture: string;
  address: string;
}

export default function ProfilesPage() {
  const initialForm: ProfileFormData = {
    user_id: "",
    bio: "",
    profile_picture: "",
    address: "",
  };

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [formData, setFormData] =
    useState<ProfileFormData>(initialForm);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // =========================
  // Auth Headers
  // =========================
  const getAuthHeaders = () => {
    const token = Cookies.get("token");

    return {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
    };
  };

  // =========================
  // Fetch Profiles
  // =========================
  const fetchProfiles = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/profile/all`, {
        headers: getAuthHeaders(),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Failed to fetch profiles"
        );
      }

      const profilesData = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      setProfiles(profilesData);
    } catch (error: any) {
      console.error("Error fetching profiles:", error);
      setError(
        error.message || "Failed to fetch profiles"
      );
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  // =========================
  // Statistics
  // =========================
  const stats = useMemo(() => {
    const withBio = profiles.filter(
      (profile) => profile.bio?.trim()
    ).length;

    const withAddress = profiles.filter(
      (profile) => profile.address?.trim()
    ).length;

    return {
      total: profiles.length,
      withBio,
      withAddress,
    };
  }, [profiles]);

  // =========================
  // Search
  // =========================
  const filteredProfiles = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    if (!searchValue) {
      return profiles;
    }

    return profiles.filter((profile) => {
      const userId = String(profile.user_id);
      const id = String(profile.id);

      const bio =
        profile.bio?.toLowerCase() || "";

      const address =
        profile.address?.toLowerCase() || "";

      return (
        id.includes(searchValue) ||
        userId.includes(searchValue) ||
        bio.includes(searchValue) ||
        address.includes(searchValue)
      );
    });
  }, [profiles, search]);

  // =========================
  // Input Change
  // =========================
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // Create / Update
  // =========================
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const url =
        editingId !== null
          ? `${API_URL}/profile/update/${editingId}`
          : `${API_URL}/profile/create`;

      const method =
        editingId !== null ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify({
          ...formData,
          user_id: Number(formData.user_id),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Operation failed"
        );
      }

      alert(
        editingId !== null
          ? "Profile updated successfully!"
          : "Profile created successfully!"
      );

      setFormData(initialForm);
      setEditingId(null);

      await fetchProfiles();
    } catch (error: any) {
      console.error("Error saving profile:", error);

      setError(
        error.message || "Something went wrong"
      );

      alert(
        error.message || "Something went wrong"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // Edit
  // =========================
  const handleEdit = (profile: Profile) => {
    setEditingId(profile.id);

    setFormData({
      user_id: String(profile.user_id),
      bio: profile.bio || "",
      profile_picture:
        profile.profile_picture || "",
      address: profile.address || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Cancel Edit
  // =========================
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  // =========================
  // Delete
  // =========================
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this profile?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const res = await fetch(
        `${API_URL}/profile/delete/${id}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to delete profile"
        );
      }

      alert("Profile deleted successfully!");

      await fetchProfiles();
    } catch (error: any) {
      console.error(
        "Error deleting profile:",
        error
      );

      setError(
        error.message ||
          "Failed to delete profile"
      );

      alert(
        error.message ||
          "Failed to delete profile"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">

        {/* ======================================
            HEADER
        ====================================== */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-blue-600" />

              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Administration
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Profile Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create, update and manage user profiles.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Profiles
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.total}
            </p>
          </div>
        </div>

        {/* ======================================
            STAT CARDS
        ====================================== */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Profiles
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {stats.total}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <span className="text-xl font-bold">
                  P
                </span>
              </div>

            </div>
          </div>

          {/* Bio */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Profiles With Bio
                </p>

                <p className="mt-2 text-3xl font-bold text-emerald-600">
                  {stats.withBio}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <span className="text-xl">
                  ✓
                </span>
              </div>

            </div>
          </div>

          {/* Address */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Profiles With Address
                </p>

                <p className="mt-2 text-3xl font-bold text-purple-600">
                  {stats.withAddress}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <span className="text-xl">
                  A
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* ======================================
            ERROR
        ====================================== */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* ======================================
            PROFILE FORM
        ====================================== */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Form Header */}
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editingId !== null
                    ? "Update Profile"
                    : "Create New Profile"}
                </h2>

                <p className="text-sm text-slate-500">
                  {editingId !== null
                    ? "Modify the selected profile information."
                    : "Create a profile and associate it with a user."}
                </p>
              </div>

              {editingId !== null && (
                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editing Profile #{editingId}
                </span>
              )}

            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-6"
          >

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* User ID */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  User ID
                </label>

                <input
                  type="number"
                  name="user_id"
                  value={formData.user_id}
                  onChange={handleChange}
                  placeholder="Enter User ID"
                  min="1"
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Profile Picture */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Profile Picture URL
                </label>

                <input
                  type="text"
                  name="profile_picture"
                  value={
                    formData.profile_picture
                  }
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Bio */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Bio
                </label>

                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Write profile bio..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {editingId !== null && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`h-11 rounded-xl px-6 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingId !== null
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {submitting
                  ? "Saving..."
                  : editingId !== null
                  ? "Update Profile"
                  : "Create Profile"}
              </button>

            </div>
          </form>
        </div>

        {/* ======================================
            PROFILES TABLE
        ====================================== */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Profiles
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage all registered profiles.
                </p>
              </div>

              {/* Search */}
              <div className="w-full xl:w-96">
                <input
                  type="text"
                  placeholder="Search by ID, user, bio or address..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    ID
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    User
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Bio
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Address
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center">

                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

                        <p className="mt-3 text-sm text-slate-500">
                          Loading profiles...
                        </p>

                      </div>
                    </td>
                  </tr>
                ) : filteredProfiles.length > 0 ? (
                  filteredProfiles.map(
                    (profile) => (
                      <tr
                        key={profile.id}
                        className="group transition hover:bg-slate-50/70"
                      >

                        {/* ID */}
                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                              P
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                #{profile.id}
                              </p>

                              <p className="text-xs text-slate-400">
                                Profile ID
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* User */}
                        <td className="px-6 py-4">

                          <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                            User #{profile.user_id}
                          </span>

                        </td>

                        {/* Bio */}
                        <td className="max-w-[350px] px-6 py-4">

                          {profile.bio ? (
                            <p
                              className="truncate text-sm text-slate-600"
                              title={profile.bio}
                            >
                              {profile.bio}
                            </p>
                          ) : (
                            <span className="text-sm text-slate-400">
                              No bio
                            </span>
                          )}

                        </td>

                        {/* Address */}
                        <td className="max-w-[300px] px-6 py-4">

                          {profile.address ? (
                            <p
                              className="truncate text-sm text-slate-600"
                              title={profile.address}
                            >
                              {profile.address}
                            </p>
                          ) : (
                            <span className="text-sm text-slate-400">
                              No address
                            </span>
                          )}

                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4">

                          <div className="flex justify-end gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(profile)
                              }
                              className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  profile.id
                                )
                              }
                              className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>
                    )
                  )
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >

                      <div className="mx-auto flex max-w-sm flex-col items-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl font-bold text-slate-400">
                          P
                        </div>

                        <h3 className="mt-4 font-semibold text-slate-800">
                          No profiles found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {search
                            ? "Try changing your search."
                            : "Create your first profile using the form above."}
                        </p>

                      </div>

                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* Footer */}
          {!loading &&
            filteredProfiles.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-700">
                    {filteredProfiles.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-700">
                    {profiles.length}
                  </span>{" "}
                  profiles
                </p>

              </div>
            )}

        </div>
      </div>
    </div>
  );
}