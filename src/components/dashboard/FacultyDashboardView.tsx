"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, Bell, CheckCircle2, Clock, Plus, ArrowRight, BookOpen, TrendingUp } from "lucide-react";
import apiClient from "@/lib/apiClient";
import { useAuthStore } from "@/lib/authStore";
import { staggerContainer, fadeSlideUp } from "@/lib/animations";

type DashboardCourse = {
  id: string;
  course_code: string;
  course_name: string;
  semester?: number;
  enrolled_students?: number;
  co_status?: string;
  marks_status?: string;
  action_url?: string;
};

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function StatBlock({ label, value, accent = "text-white" }: { label: string; value: string | number; accent?: string }) {
  return (
    <div className="flex flex-col gap-1 py-5 px-6 border-r border-white/[0.04] last:border-r-0">
      <span className="text-[10px] font-mono text-white/25 uppercase tracking-[0.2em]">{label}</span>
      <span className={`text-3xl font-display font-medium ${accent}`}>{value}</span>
    </div>
  );
}

export function FacultyDashboardView() {
  const { activeAY, user } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<any>(null);
  const [activity, setActivity] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashRes, actRes, notifRes] = await Promise.all([
        apiClient.getFacultyDashboard({ ay_code: activeAY }),
        apiClient.getFacultyActivityLog(10),
        apiClient.getNotifications(),
      ]);
      setDashboard(dashRes);
      setActivity(asArray<any>(dashRes?.recent_activity?.items ?? actRes?.items ?? actRes?.activities ?? actRes));
      setNotifications(asArray<any>(notifRes?.items ?? notifRes?.notifications ?? notifRes));
    } catch (e: any) {
      setError(typeof e?.message === "string" ? e.message : "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, [activeAY]);

  useEffect(() => {
    void load();
  }, [load]);

  const courses = useMemo(() => {
    const rows = asArray<any>(dashboard?.courses_table?.rows);
    const myCourses = asArray<any>(dashboard?.my_courses);
    if (rows.length) {
      return rows.map((r: any) => ({
        id: r.course_id,
        course_code: r.course_code,
        course_name: r.course_name,
        semester: r.semester,
        enrolled_students: r.enrolled_students,
        co_status: r.co_status,
        marks_status: r.marks_status,
        action_url: r.actions?.[0]?.link,
      })) as DashboardCourse[];
    }
    return myCourses.map((c: any) => ({
      id: c.id,
      course_code: c.course_code,
      course_name: c.course_name,
      semester: c.semester,
      enrolled_students: undefined,
      co_status: undefined,
      marks_status: undefined,
      action_url: `/faculty/course/${c.id}/co-generation`,
    })) as DashboardCourse[];
  }, [dashboard]);

  const pendingActions = useMemo(() => {
    const items = asArray<any>(dashboard?.pending_actions?.items ?? dashboard?.pending_actions ?? dashboard?.actions);
    return items.map((a: any) => ({
      ...a,
      text: a.description ?? a.text ?? a.label,
      href: a.action_link ?? a.go_link ?? a.href,
    }));
  }, [dashboard]);

  const unread = useMemo(
    () => notifications.filter((n) => !n?.is_read && !n?.read).length,
    [notifications],
  );

  if (loading) {
    return (
      <div className="flex flex-col gap-6 py-20 px-6 md:px-10 animate-pulse">
        <div className="h-8 w-64 bg-white/[0.03] rounded" />
        <div className="h-4 w-48 bg-white/[0.02] rounded" />
        <div className="grid grid-cols-3 gap-0 mt-6">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-white/[0.02] border-r border-white/[0.03] last:border-r-0" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 px-6 md:px-10">
        <div className="flex items-start gap-4 p-6 bg-alert/5 border border-alert/20">
          <AlertCircle className="w-5 h-5 text-alert shrink-0 mt-0.5" />
          <div>
            <p className="text-alert text-sm font-medium mb-1">Dashboard Error</p>
            <p className="text-white/50 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      variants={staggerContainer} 
      initial="hidden" 
      animate="visible" 
      className="flex flex-col gap-0 pb-24 px-6 md:px-10"
    >
      {/* ── HEADER ── */}
      <motion.section variants={fadeSlideUp} className="pt-8 pb-6 border-b border-white/[0.04]">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-aurora animate-pulse" />
              <span className="text-[10px] font-mono text-white/25 uppercase tracking-[0.25em]">Faculty Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl text-white font-display font-medium tracking-tight">
              {dashboard?.header?.welcome_line ?? (user?.name ? `Welcome, ${user.name}` : "Welcome")}
            </h1>
            <p className="text-white/30 text-sm mt-2 font-light">Academic Year {activeAY}</p>
          </div>
          <Link 
            href="/faculty/course/new"
            className="flex items-center gap-2 bg-brand hover:bg-brand-light text-white text-sm font-medium px-5 py-3 transition-all duration-300 glow-brand"
          >
            <Plus className="w-4 h-4" />
            New Course
          </Link>
        </div>
      </motion.section>

      {/* ── STATS ROW (no cards) ── */}
      <motion.section variants={fadeSlideUp} className="grid grid-cols-3 border-b border-white/[0.04]">
        <StatBlock label="Courses" value={courses.length} accent="text-white" />
        <StatBlock label="Pending" value={pendingActions.length} accent={pendingActions.length > 0 ? "text-warn" : "text-white/20"} />
        <StatBlock label="Unread" value={unread} accent={unread > 0 ? "text-brand" : "text-white/20"} />
      </motion.section>

      {/* ── COURSES TABLE ── */}
      <motion.section variants={fadeSlideUp} className="pt-10 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-4 h-4 text-brand/50" />
            <h2 className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Active Courses</h2>
          </div>
          <span className="text-[10px] font-mono text-white/15">{courses.length} total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/[0.05]">
                {["Code", "Course Name", "Sem", "Students", "CO Status", "Marks", ""].map(h => (
                  <th key={h} className="text-[10px] font-mono text-white/20 uppercase tracking-[0.15em] py-3 px-4 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id} className="border-b border-white/[0.03] hover:bg-white/[0.015] transition-colors duration-200 group">
                  <td className="py-4 px-4 text-sm font-mono text-brand/70">{c.course_code}</td>
                  <td className="py-4 px-4 text-sm text-white/80 font-medium">{c.course_name}</td>
                  <td className="py-4 px-4 text-sm text-white/40">{c.semester ?? "—"}</td>
                  <td className="py-4 px-4 text-sm text-white/40">{c.enrolled_students ?? "—"}</td>
                  <td className="py-4 px-4 text-sm text-white/40">{c.co_status ?? "—"}</td>
                  <td className="py-4 px-4 text-sm text-white/40">{c.marks_status ?? "—"}</td>
                  <td className="py-4 px-4">
                    <Link 
                      className="flex items-center gap-1 text-xs font-mono text-brand/60 hover:text-brand group-hover:text-brand transition-colors uppercase tracking-wider" 
                      href={c.action_url ?? `/faculty/course/${c.id}/co-generation`}
                    >
                      Open <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td className="px-4 py-12 text-white/20 text-sm italic text-center" colSpan={7}>
                    No courses assigned yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* ── ACTIVITY + NOTIFICATIONS (side by side, no cards) ── */}
      <motion.section variants={fadeSlideUp} className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-white/[0.04]">
        {/* Activity */}
        <div className="py-8 pr-8 lg:border-r lg:border-white/[0.04]">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-4 h-4 text-aurora/50" />
            <h2 className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Recent Activity</h2>
          </div>
          <div className="flex flex-col divide-y divide-white/[0.03]">
            {activity.slice(0, 8).map((a, idx) => (
              <div key={idx} className="py-3 group">
                <p className="text-sm text-white/50 group-hover:text-white/70 transition-colors">{a.text ?? a.action ?? a.message ?? "Activity"}</p>
                <p className="text-[10px] font-mono text-white/20 mt-1">{a.time_ago ?? a.timestamp ?? a.at ?? ""}</p>
              </div>
            ))}
            {activity.length === 0 && <p className="text-sm text-white/15 italic py-4">No recent activity</p>}
          </div>
        </div>

        {/* Notifications */}
        <div className="py-8 pl-0 lg:pl-8">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-4 h-4 text-insight/50" />
            <h2 className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Notifications</h2>
            {unread > 0 && (
              <span className="text-[9px] font-mono bg-brand/20 text-brand px-2 py-0.5 rounded-full">{unread} new</span>
            )}
          </div>
          <div className="flex flex-col divide-y divide-white/[0.03]">
            {notifications.slice(0, 8).map((n, idx) => {
              const isRead = Boolean(n?.is_read ?? n?.read);
              return (
                <div key={idx} className="py-3 group">
                  <p className={`text-sm ${isRead ? "text-white/30" : "text-white/70"} group-hover:text-white/80 transition-colors`}>
                    {n.title || "Notification"}
                  </p>
                  {n.message && <p className="text-xs text-white/20 mt-1">{n.message}</p>}
                  <p className="text-[10px] font-mono text-white/15 mt-1">{n.created_at || n.timestamp || ""}</p>
                </div>
              );
            })}
            {notifications.length === 0 && <p className="text-sm text-white/15 italic py-4">No notifications</p>}
          </div>
        </div>
      </motion.section>

      {/* ── PRIORITY ACTIONS ── */}
      <motion.section variants={fadeSlideUp} className="py-8 border-t border-white/[0.04]">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-4 h-4 text-warn/50" />
          <h2 className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Priority Actions</h2>
        </div>
        <div className="flex flex-col divide-y divide-white/[0.03]">
          {pendingActions.map((a, idx) => (
            <div key={idx} className="flex items-center justify-between py-4 group">
              <div className="flex items-center gap-3">
                {a.overdue ? (
                  <AlertCircle className="w-4 h-4 text-alert" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-warn/50" />
                )}
                <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">
                  {a.text ?? a.description ?? a.label ?? "Action"}
                </span>
              </div>
              {(a.href ?? a.action_link ?? a.go_link) ? (
                <Link 
                  className="flex items-center gap-1 text-[10px] font-mono text-brand/60 hover:text-brand transition-colors uppercase tracking-[0.15em]" 
                  href={a.href ?? a.action_link ?? a.go_link}
                >
                  Go <ArrowRight className="w-3 h-3" />
                </Link>
              ) : null}
            </div>
          ))}
          {pendingActions.length === 0 && <p className="text-sm text-white/15 italic py-4">No pending actions</p>}
        </div>
      </motion.section>
    </motion.div>
  );
}
