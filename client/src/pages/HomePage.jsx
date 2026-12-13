import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ItemCard from "../components/ItemCard.jsx";

const StepCard = ({ number, icon, title, desc }) => (
  <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col justify-between transition-colors hover:border-violet-200">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-xs font-semibold text-gray-400 tabular-nums tracking-wider">
          {number}
        </span>
      </div>
      <h3 className="font-semibold text-gray-900 text-base mb-1.5">
        {title}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const StatItem = ({ value, label, loading }) => (
  <div className="px-5 py-4 flex flex-col">
    <span className="text-2xl font-bold text-gray-900 tabular-nums tracking-tight">
      {loading ? "—" : value}
    </span>
    <span className="text-xs text-gray-500 font-medium mt-0.5">
      {label}
    </span>
  </div>
);

const HomePage = () => {
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [recentItems, setRecentItems] = useState([]);
  const [recentLoading, setRecentLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/items/stats");
        setStats(data);
      } catch {
        // silently fail — stats are non-critical
      } finally {
        setStatsLoading(false);
      }
    };

    const fetchRecent = async () => {
      try {
        const { data } = await api.get("/items");
        setRecentItems(data.slice(0, 6));
      } catch {
        // silently fail
      } finally {
        setRecentLoading(false);
      }
    };

    fetchStats();
    fetchRecent();
  }, []);

  const previewItems = recentItems.slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="pt-4 pb-8 sm:pt-8 sm:pb-12 border-b border-gray-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-200/70 text-violet-700 text-xs font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
              Campus Lost &amp; Found
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-950 tracking-tight leading-[1.12] mb-5">
              Find What's Lost.
              <br />
              <span className="text-violet-700">Return What's Found.</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-[17px] leading-relaxed max-w-xl mb-8">
              Lost something? Let&apos;s bring it back. Report lost belongings, search items found around campus, and connect directly with owners to coordinate a safe handover.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/items"
                className="btn-primary font-semibold px-5 py-2.5 rounded-lg text-sm text-center"
              >
                Browse Items
              </Link>
              <Link
                to="/post-item"
                className="btn-outline font-semibold px-5 py-2.5 rounded-lg text-sm text-center"
              >
                Report Item
              </Link>
            </div>
          </div>

          {/* Right column: Product-oriented live feed preview */}
          <div className="lg:col-span-6 animate-fade-up delay-100">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Preview header bar */}
              <div className="px-4 py-3 bg-gray-50/80 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-gray-700">
                    Recent Campus Feed
                  </span>
                </div>
                <Link
                  to="/items"
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline transition-colors"
                >
                  View All →
                </Link>
              </div>

              {/* Preview body */}
              <div className="p-3.5 space-y-2">
                {recentLoading ? (
                  [...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-100 animate-pulse"
                    >
                      <div className="w-11 h-11 rounded-lg bg-gray-100 shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 bg-gray-100 rounded w-1/2" />
                        <div className="h-3 bg-gray-100 rounded w-1/3" />
                      </div>
                    </div>
                  ))
                ) : previewItems.length === 0 ? (
                  <div className="py-10 px-4 text-center">
                    <p className="text-sm font-medium text-gray-700 mb-1">
                      No items reported yet
                    </p>
                    <p className="text-xs text-gray-500 mb-4">
                      New lost and found reports will appear here as students post them.
                    </p>
                    <Link
                      to="/post-item"
                      className="inline-flex items-center text-xs font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      + Report the first item
                    </Link>
                  </div>
                ) : (
                  previewItems.map((item) => (
                    <Link
                      key={item._id}
                      to={`/items/${item._id}`}
                      className="flex items-center gap-3.5 p-2.5 rounded-xl border border-gray-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all duration-150 group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200/70 overflow-hidden shrink-0 flex items-center justify-center">
                        {item.imageURL ? (
                          <img
                            src={item.imageURL}
                            alt={item.title}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                          />
                        ) : (
                          <svg
                            className="w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                            />
                          </svg>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-violet-700 transition-colors">
                            {item.title}
                          </p>
                          <span
                            className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded shrink-0 ${
                              item.type === "lost"
                                ? "bg-red-50 text-red-700 border border-red-200/70"
                                : "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                            }`}
                          >
                            {item.type}
                          </span>
                          {item.isDemo && (
                            <span className="text-[10px] font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded shrink-0 hidden sm:inline">
                              Demo listing
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                          <span className="truncate">{item.location}</span>
                          <span className="text-gray-300">·</span>
                          <span className="tabular-nums shrink-0 text-gray-400">
                            {item.date
                              ? new Date(item.date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                })
                              : "—"}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs text-gray-400 group-hover:text-violet-700 group-hover:translate-x-0.5 transition-all shrink-0">
                        →
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Platform Statistics */}
        <div className="mt-10 bg-white border border-gray-200 rounded-xl grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
          <StatItem
            value={stats?.totalItems ?? 0}
            label="Items Reported"
            loading={statsLoading}
          />
          <StatItem
            value={stats?.resolvedItems ?? 0}
            label="Items Resolved"
            loading={statsLoading}
          />
          <StatItem
            value={stats?.totalUsers ?? 0}
            label="Registered Users"
            loading={statsLoading}
          />
          <StatItem
            value={stats?.totalClaims ?? 0}
            label="Claims Submitted"
            loading={statsLoading}
          />
        </div>
        {!statsLoading && stats?.demoItems > 0 && (
          <p className="text-[11px] text-gray-400 mt-2.5 text-right">
            Totals are calculated from database records and include {stats.demoItems} sample demo listings.
          </p>
        )}
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="scroll-mt-20">
        <div className="mb-8">
          <p className="text-xs font-semibold text-violet-700 uppercase tracking-wider mb-1.5">
            Workflow
          </p>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            How It Works
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Three straightforward steps to recover or return campus belongings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
          <StepCard
            number="01"
            title="Report an Item"
            desc="Report something you've lost or found."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4" />
              </svg>
            }
          />
          <StepCard
            number="02"
            title="Browse & Discover"
            desc="Search through reported belongings."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
          <StepCard
            number="03"
            title="Reconnect"
            desc="Connect with the person and recover the item."
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Recently Reported */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              Recently Reported
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Latest lost and found listings from across campus.
            </p>
          </div>
          <Link
            to="/items"
            className="text-sm font-semibold text-violet-700 hover:text-violet-800 transition-colors whitespace-nowrap"
          >
            View all →
          </Link>
        </div>

        {recentLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse"
              >
                <div className="h-44 bg-gray-100" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : recentItems.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 text-center py-14 px-4">
            <p className="text-sm font-medium text-gray-700">No items reported yet.</p>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Be the first to report a lost or found item on campus.
            </p>
            <Link
              to="/post-item"
              className="btn-primary inline-block text-sm font-semibold px-4 py-2 rounded-lg"
            >
              Report an Item
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {recentItems.map((item, i) => (
              <ItemCard key={item._id} item={item} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="bg-violet-50/70 border border-violet-200/80 rounded-2xl px-6 py-10 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Misplaced or found something on campus?
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Post a listing in under a minute so the right person can find it.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/post-item"
            className="btn-primary font-semibold px-5 py-2.5 rounded-lg text-sm"
          >
            Report an Item
          </Link>
          <Link
            to="/items"
            className="btn-outline font-semibold px-5 py-2.5 rounded-lg text-sm"
          >
            Browse Items
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
