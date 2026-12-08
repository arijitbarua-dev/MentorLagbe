"use client";

import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "motion/react";
import {
  BadgeCheck,
  CircleCheck,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { useAdminStore } from "@/app/components/AdminStore";
import type { UserRole } from "@/app/components/adminData";
import { roleOptions } from "@/app/components/adminData";
import { cn } from "@/lib/utils";

type RoleTab = "all" | UserRole;

const rolePill: Record<UserRole, { label: string; className: string }> = {
  student: { label: "Student", className: "bg-[#e7f0ff] text-[#2563eb]" },
  tutor: { label: "Tutor", className: "bg-[#d9f6eb] text-[#075b43]" },
  admin: { label: "Admin", className: "bg-[#efe7ff] text-[#7c3aed]" },
};

const avatarStyles = [
  "bg-[#d9f6eb] text-[#075b43]",
  "bg-[#ffe9d6] text-[#c2410c]",
  "bg-[#e7f0ff] text-[#2563eb]",
  "bg-[#efe7ff] text-[#7c3aed]",
];

export default function AdminUsersPage() {
  const { users, stats, setRole } = useAdminStore();

  const [query, setQuery] = useState("");
  const [roleTab, setRoleTab] = useState<RoleTab>("all");
  const [savedId, setSavedId] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      all: users.length,
      student: users.filter((user) => user.role === "student").length,
      tutor: users.filter((user) => user.role === "tutor").length,
      admin: users.filter((user) => user.role === "admin").length,
    }),
    [users]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return users.filter((user) => {
      if (roleTab !== "all" && user.role !== roleTab) return false;
      if (
        needle &&
        !user.name.toLowerCase().includes(needle) &&
        !user.email.toLowerCase().includes(needle) &&
        !user.location.toLowerCase().includes(needle)
      ) {
        return false;
      }
      return true;
    });
  }, [users, roleTab, query]);

  const tabs: { key: RoleTab; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "student", label: "Students", count: counts.student },
    { key: "tutor", label: "Tutors", count: counts.tutor },
    { key: "admin", label: "Admins", count: counts.admin },
  ];

  const handleRoleChange = (id: string, role: UserRole) => {
    setRole(id, role);
    setSavedId(id);
    // Clear the transient "Role updated" indicator.
    window.setTimeout(() => {
      setSavedId((current) => (current === id ? null : current));
    }, 2500);
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          User Management
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          All registered users — manage roles (student, tutor, admin) via the
          BetterAuth Admin plugin.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Users"
          value={stats.totalUsers.toLocaleString("en-US")}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">+312</span> this
              month
            </span>
          }
          icon={<Users className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Students"
          value={stats.students.toLocaleString("en-US")}
          sub="Registered learners"
          icon={<UserCheck className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Tutors"
          value={stats.tutors.toLocaleString("en-US")}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">
                {stats.verifiedTutors.toLocaleString("en-US")} verified
              </span>{" "}
              mentors
            </span>
          }
          icon={<BadgeCheck className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Admins"
          value={stats.admins}
          sub="Full platform access"
          icon={<ShieldCheck className="size-5 text-[#7c3aed]" />}
          iconClassName="bg-[#efe7ff]"
        />
      </section>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search by name, email, location..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-4 pl-9 text-sm text-[#26334a] outline-none transition-colors placeholder:text-[#8993a5] focus:border-[#0b3d2c]/40"
          />
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const active = roleTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRoleTab(tab.key)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {tab.label}{" "}
                <span className={active ? "text-white/70" : "text-slate-400"}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Users table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f8f9fc]">
                <th className="w-[32%] min-w-[240px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  User
                </th>
                <th className="w-[160px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Role
                </th>
                <th className="w-[100px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Plan
                </th>
                <th className="w-[120px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Status
                </th>
                <th className="w-[120px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Joined
                </th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence initial={false}>
                {filtered.map((user, index) => {
                  const pill = rolePill[user.role];

                  return (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="border-t border-slate-100 align-middle transition-colors hover:bg-slate-50/70"
                    >
                      {/* User */}
                      <td className="px-4 py-4">
                        <div className="flex items-start gap-3">
                          <span
                            className={cn(
                              "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg text-xs font-bold",
                              avatarStyles[index % avatarStyles.length]
                            )}
                          >
                            {user.image ? (
                              <img
                                src={user.image}
                                alt={user.name}
                                className="size-full object-cover"
                              />
                            ) : (
                              user.initials
                            )}
                          </span>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#17233d]">
                              {user.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-slate-500">
                              {user.email}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-slate-400">
                              {user.location}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role (BetterAuth Admin setRole) */}
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <select
                            value={user.role}
                            onChange={(event) =>
                              handleRoleChange(user.id, event.target.value as UserRole)
                            }
                            aria-label={`Role for ${user.name}`}
                            className={cn(
                              "h-9 w-full cursor-pointer rounded-lg border px-2.5 text-xs font-semibold outline-none transition-colors",
                              "border-slate-200 bg-white text-[#26334a] focus:border-[#0b3d2c]/40",
                              user.role === "admin" &&
                                "border-[#efe7ff] bg-[#f6f2ff] text-[#7c3aed]"
                            )}
                          >
                            {roleOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>

                          <AnimatePresence>
                            {savedId === user.id && (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0f7a5f]"
                              >
                                <CircleCheck className="size-3" />
                                Role updated
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
                            user.plan === "Pro"
                              ? "bg-[#0b3d2c] text-white"
                              : "bg-slate-100 text-slate-500"
                          )}
                        >
                          {user.plan}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
                            user.status === "active"
                              ? "bg-[#d9f6eb] text-[#075b43]"
                              : "bg-[#ffe4e6] text-[#be123c]"
                          )}
                        >
                          {user.status === "active" ? "Active" : "Suspended"}
                        </span>
                      </td>

                      {/* Joined */}
                      <td className="px-4 py-4 text-xs font-medium text-slate-500">
                        {user.joinedAt}
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
          <p className="text-xs text-slate-500">
            Showing {filtered.length} of {users.length} loaded users •{" "}
            {stats.totalUsers.toLocaleString("en-US")} registered platform-wide
          </p>

          <span className="text-[11px] font-semibold text-[#0f7a5f]">
            Roles sync via BetterAuth Admin
          </span>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No users found.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try a different search term or clear the active role filter.
          </p>
        </div>
      )}
    </div>
  );
}