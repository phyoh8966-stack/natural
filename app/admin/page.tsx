"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Lock,
  Phone,
  RefreshCw,
  Search,
  Users,
  XCircle,
} from "lucide-react";

interface RsvpEntry {
  id: number;
  timestamp: string;
  guestName: string;
  attendance: string;
  guestCount: number;
  phone: string;
  message: string;
}

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx4J2dKFRlg2TbkVfx4lCnKiumQglo7oHjw3PsZNMn3dwTFVK7C4gjvS7jExgLtsFfM-A/exec";

const ADMIN_PASSCODE = "2027";

export default function AdminRsvpPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);

  const [entries, setEntries] = useState<RsvpEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "yes" | "no">("all");
  const [query, setQuery] = useState("");

  const fetchRsvps = async () => {
    setLoading(true);
    try {
      const res = await fetch(GOOGLE_SCRIPT_URL);
      const data = await res.json();
      if (Array.isArray(data)) {
        setEntries(data);
      }
    } catch {
      // Handle fetch error silently
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (unlocked) {
      fetchRsvps();
    }
  }, [unlocked]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PASSCODE) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  if (!unlocked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF6EE] px-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm rounded-3xl border border-[#C6A25A]/80 bg-[#FFFDF9] p-8 text-center shadow-[0_20px_50px_rgba(30,59,47,0.1)]"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A25A] bg-[#1E3B2F] text-[#E5C675]">
            <Lock size={20} />
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
            DITHAR &amp; NAY YI · ADMIN
          </p>
          <h1 className="mt-1 font-serif text-2xl text-[#1E3B2F]">
            RSVP Guest Dashboard
          </h1>
          <p className="mt-2 text-xs text-[#6E5A47]">
            Enter passcode to view guest attendance
          </p>

          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Passcode (2027)"
            className="mt-5 w-full rounded-xl border border-[#DFD2BA] bg-[#FAF6EE]/70 px-4 py-2.5 text-center text-sm tracking-widest text-[#2A211C] outline-none focus:border-[#C6A25A] focus:bg-white"
          />
          {pinError && (
            <p className="mt-2 text-xs text-[#B85A4A]">
              Incorrect passcode. Please try again.
            </p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-full border border-[#C6A25A] bg-[#1E3B2F] py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF6EE] transition hover:bg-[#152B22]"
          >
            Unlock Dashboard
          </button>
        </form>
      </main>
    );
  }

  const attendingList = entries.filter((e) => e.attendance === "yes");
  const declinedList = entries.filter((e) => e.attendance === "no");
  const totalGuests = attendingList.reduce(
    (sum, item) => sum + (Number(item.guestCount) || 1),
    0
  );

  const filteredEntries = entries.filter((item) => {
    const matchesTab =
      filter === "all" ? true : item.attendance === filter;
    const matchesQuery =
      !query.trim() ||
      item.guestName.toLowerCase().includes(query.toLowerCase()) ||
      item.phone.toLowerCase().includes(query.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-[#FAF6EE] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DCCB] pb-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
              03 JAN 2027 · LOTTE HOTEL YANGON
            </p>
            <h1 className="mt-1 font-serif text-3xl text-[#1E3B2F]">
              Dithar &amp; NAY YI — RSVP List
            </h1>
          </div>

          <button
            type="button"
            onClick={fetchRsvps}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1E3B2F] shadow-2xs transition hover:bg-[#F3ECE0]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
          <div className="rounded-2xl border border-[#C6A25A]/70 bg-[#FFFDF9] p-4 text-center shadow-2xs">
            <Users size={18} className="mx-auto text-[#1E3B2F]" />
            <p className="mt-2 font-serif text-2xl font-semibold text-[#1E3B2F] sm:text-3xl">
              {totalGuests}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E6E35]">
              Total Seats
            </p>
          </div>

          <div className="rounded-2xl border border-[#C6A25A]/70 bg-[#FFFDF9] p-4 text-center shadow-2xs">
            <CheckCircle2 size={18} className="mx-auto text-[#2D5242]" />
            <p className="mt-2 font-serif text-2xl font-semibold text-[#1E3B2F] sm:text-3xl">
              {attendingList.length}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E6E35]">
              Attending
            </p>
          </div>

          <div className="rounded-2xl border border-[#C6A25A]/70 bg-[#FFFDF9] p-4 text-center shadow-2xs">
            <XCircle size={18} className="mx-auto text-[#9E5A4C]" />
            <p className="mt-2 font-serif text-2xl font-semibold text-[#1E3B2F] sm:text-3xl">
              {declinedList.length}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E6E35]">
              Declined
            </p>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {(["all", "yes", "no"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  filter === tab
                    ? "border-[#1E3B2F] bg-[#1E3B2F] text-[#FAF6EE]"
                    : "border-[#DFD2BA] bg-[#FFFDF9] text-[#4A3F35]"
                }`}
              >
                {tab === "all"
                  ? `All (${entries.length})`
                  : tab === "yes"
                  ? `Will Attend (${attendingList.length})`
                  : `Not Attend (${declinedList.length})`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8E6E35]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or phone..."
              className="w-full rounded-full border border-[#DFD2BA] bg-[#FFFDF9] py-2 pr-4 pl-9 text-xs text-[#2A211C] outline-none focus:border-[#C6A25A]"
            />
          </div>
        </div>

        {/* Guest List */}
        <div className="mt-6 space-y-3">
          {loading && entries.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#6E5A47]">
              Loading RSVP responses...
            </p>
          ) : filteredEntries.length === 0 ? (
            <p className="rounded-2xl border border-[#E5DCCB] bg-[#FFFDF9] py-12 text-center text-sm text-[#6E5A47]">
              No RSVP entries found.
            </p>
          ) : (
            filteredEntries.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E5D7BE] bg-[#FFFDF9] p-4 shadow-2xs sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#1E3B2F]">
                      {item.guestName}
                    </h2>
                    {item.phone && (
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#6E5A47]">
                        <Phone size={12} className="text-[#8E6E35]" />
                        {item.phone}
                      </p>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      item.attendance === "yes"
                        ? "bg-[#1E3B2F] text-[#FAF6EE]"
                        : "bg-[#F3ECE0] text-[#7A5C4D]"
                    }`}
                  >
                    <CalendarCheck size={12} />
                    {item.attendance === "yes"
                      ? `Will Attend · ${item.guestCount || 1} Guest(s)`
                      : "Not Attend"}
                  </span>
                </div>

                {item.message && (
                  <p className="mt-3 rounded-xl bg-[#FAF6EE] px-3.5 py-2.5 font-serif italic text-xs text-[#4A3F35]">
                    &ldquo;{item.message}&rdquo;
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}