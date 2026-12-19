"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudDownload,
  Download,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  ListChecks,
  Loader2,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import BrandLogo from "@/components/site/brand-logo";
import type {
  ContactLead,
  EmailTemplateStep,
  IntegrationStatus,
  LeadStatus,
  NewsletterSubscriber,
  OutreachProspect,
  OutreachSendLog,
  OutreachSettings,
} from "@/lib/admin-store";

interface OutreachStats {
  todayKey: string;
  sentToday: number;
  brevoSentToday: number;
  resendSentToday: number;
  newSentToday?: number;
  followUpSentToday?: number;
  brevoDailyLimit: number;
  resendDailyLimit: number;
  dailyNewLimit?: number;
  dailyFollowUpLimit?: number;
  dailyLimit: number;
  remainingToday: number;
  queuedNew: number;
  dueFollowUps: number;
  activeInSequence: number;
  completed: number;
  replied: number;
  unsubscribed: number;
  totalProspects: number;
}

interface BrevoListItem {
  id: number;
  name: string;
  totalSubscribers: number;
}

type AdminTab = "leads" | "newsletter" | "outreach" | "sequence" | "logs" | "settings";

const LEAD_STATUS_OPTIONS: { value: LeadStatus; label: string; badge: string }[] = [
  { value: "new", label: "New", badge: "bg-[#E81C49]/25 text-[#FF8CA4] border-[#E81C49]/50" },
  { value: "contacted", label: "Contacted", badge: "bg-sky-500/20 text-sky-300 border-sky-400/40" },
  { value: "qualified", label: "Qualified", badge: "bg-amber-500/20 text-amber-300 border-amber-400/40" },
  { value: "won", label: "Won", badge: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40" },
  { value: "archived", label: "Archived", badge: "bg-white/10 text-white/50 border-white/15" },
];

const MERGE_TOKENS = [
  { token: "{{first_name}}", label: "First Name" },
  { token: "{{business_name}}", label: "Business Name" },
  { token: "{{business_type}}", label: "Business Type" },
  { token: "{{problem}}", label: "Business Problem" },
  { token: "{{city}}", label: "City" },
  { token: "{{website}}", label: "Website" },
];

function formatDateShort(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function stageLabel(p: OutreachProspect): { text: string; cls: string } {
  if (p.status === "replied") {
    return { text: "Replied", cls: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40" };
  }
  if (p.status === "unsubscribed") {
    return { text: "Unsubscribed", cls: "bg-white/10 text-white/45 border-white/15" };
  }
  if (p.status === "completed" || p.stage >= 4) {
    return { text: "Completed (3/3 FU)", cls: "bg-purple-500/20 text-purple-300 border-purple-400/40" };
  }
  if (p.stage === 0) {
    return { text: "Queued", cls: "bg-white/10 text-white/75 border-white/20" };
  }
  if (p.stage === 1) {
    return { text: "Initial Sent", cls: "bg-sky-500/20 text-sky-300 border-sky-400/40" };
  }
  return {
    text: `Follow-up ${p.stage - 1}/3`,
    cls: "bg-[#E81C49]/25 text-[#FF8CA4] border-[#E81C49]/45",
  };
}

function parseCsvText(raw: string): Array<{
  email: string;
  firstName: string;
  businessName: string;
  businessType: string;
  problem: string;
  city: string;
}> {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return [];

  const splitLine = (line: string): string[] => {
    const out: string[] = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const firstRow = splitLine(lines[0]).map((c) => c.toLowerCase());
  const hasHeader = firstRow.some((c) => c.includes("email"));
  const startIdx = hasHeader ? 1 : 0;

  const findCol = (names: string[], fallback: number): number => {
    if (!hasHeader) return fallback;
    const idx = firstRow.findIndex((h) => names.some((n) => h.includes(n)));
    return idx >= 0 ? idx : fallback;
  };

  const iEmail = findCol(["email"], 0);
  const iName = findCol(["first", "name"], 1);
  const iBiz = findCol(["business_name", "company", "business"], 2);
  const iType = findCol(["type", "industry", "niche", "category"], 3);
  const iProblem = findCol(["problem", "issue", "pain", "gap"], 4);
  const iCity = findCol(["city", "location"], 5);

  const rows: Array<{
    email: string;
    firstName: string;
    businessName: string;
    businessType: string;
    problem: string;
    city: string;
  }> = [];

  for (let i = startIdx; i < lines.length; i++) {
    const cols = splitLine(lines[i]);
    const email = (cols[iEmail] || "").trim().toLowerCase();
    if (!email || !email.includes("@")) continue;
    rows.push({
      email,
      firstName: cols[iName] || "",
      businessName: cols[iBiz] || "",
      businessType: cols[iType] || "",
      problem: cols[iProblem] || "",
      city: cols[iCity] || "",
    });
  }

  return rows;
}

export default function AdminDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [defaultPasswordActive, setDefaultPasswordActive] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("outreach");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  // Data state
  const [leads, setLeads] = useState<ContactLead[]>([]);
  const [newsletterSubscribers, setNewsletterSubscribers] = useState<
    NewsletterSubscriber[]
  >([]);
  const [newsletterListInfo, setNewsletterListInfo] = useState<{
    id: number;
    name: string;
  }>({ id: 5, name: "Katella Website Newsletter" });
  const [newsletterQuery, setNewsletterQuery] = useState("");
  const [syncingNewsletter, setSyncingNewsletter] = useState(false);
  const [movingNewsletter, setMovingNewsletter] = useState(false);
  const [prospects, setProspects] = useState<OutreachProspect[]>([]);
  const [templates, setTemplates] = useState<EmailTemplateStep[]>([]);
  const [settings, setSettings] = useState<OutreachSettings | null>(null);
  const [stats, setStats] = useState<OutreachStats | null>(null);
  const [logs, setLogs] = useState<OutreachSendLog[]>([]);
  const [integrations, setIntegrations] = useState<IntegrationStatus | null>(
    null
  );
  const [refreshing, setRefreshing] = useState(false);

  // Leads filters & notes
  const [leadQuery, setLeadQuery] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("all");
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  // Brevo & Outreach state
  const [brevoLists, setBrevoLists] = useState<BrevoListItem[]>([]);
  const [brevoConnected, setBrevoConnected] = useState(false);
  const [brevoError, setBrevoError] = useState("");
  const [selectedBrevoListId, setSelectedBrevoListId] = useState<string>("");
  const [syncingBrevo, setSyncingBrevo] = useState(false);
  const [outreachSection, setOutreachSection] = useState<
    "campaign" | "new_queue" | "followups"
  >("campaign");
  const [logPage, setLogPage] = useState<number>(1);
  const [sequenceFilter, setSequenceFilter] = useState<
    | "sent_all"
    | "pending_queue"
    | "due_now"
    | "stage1"
    | "stage2"
    | "stage3"
    | "completed"
    | "replied"
  >("sent_all");
  const [sequenceQuery, setSequenceQuery] = useState<string>("");
  const [sequencePage, setSequencePage] = useState<number>(1);

  const [prospectQuery, setProspectQuery] = useState("");
  const [prospectStageFilter, setProspectStageFilter] = useState<
    | "stage0"
    | "followup_queue"
    | "due"
    | "stage1"
    | "stage2"
    | "stage3"
    | "stage4"
    | "replied"
    | "all"
  >("stage0");
  const [prospectPage, setProspectPage] = useState<number>(1);
  const [prospectsPerPage, setProspectsPerPage] = useState<number>(20);
  const [pageJumpInput, setPageJumpInput] = useState<string>("");
  const [selectedProspectIds, setSelectedProspectIds] = useState<string[]>([]);
  const [sendingSelected, setSendingSelected] = useState(false);
  const [selectedProgress, setSelectedProgress] = useState({
    done: 0,
    total: 0,
    sent: 0,
    failed: 0,
  });
  const stopSelectedRef = useRef(false);
  const [sendingProspectId, setSendingProspectId] = useState<string | null>(null);
  const [showManualComposer, setShowManualComposer] = useState(false);
  const [showTemplateEditorModal, setShowTemplateEditorModal] = useState(false);
  const [sendingManual, setSendingManual] = useState(false);
  const [manualResult, setManualResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [manualEmail, setManualEmail] = useState<{
    toEmail: string;
    toName: string;
    businessName: string;
    mode: "template" | "custom";
    step: 1 | 2 | 3 | 4;
    provider: "auto" | "brevo" | "resend";
    fromEmail: string;
    subject: string;
    headline: string;
    body: string;
  }>({
    toEmail: "",
    toName: "",
    businessName: "",
    mode: "template",
    step: 1,
    provider: "auto",
    fromEmail: "",
    subject: "Quick growth idea from Katella Digital",
    headline: "Testing direct delivery from Katella Digital",
    body: "Hi {{first_name}},\n\nThis is a live test email sent manually from the Katella Digital Outreach Command Center to verify domain authentication and inbox placement.\n\nReply directly to this email to test Reply-To routing.",
  });
  const [showAddProspect, setShowAddProspect] = useState(false);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvText, setCsvText] = useState("");
  const [newProspect, setNewProspect] = useState({
    email: "",
    firstName: "",
    businessName: "",
    businessType: "",
    problem: "",
    city: "",
  });

  // Campaign runner state
  const [batchMode, setBatchMode] = useState<"auto" | "followups" | "new">("new");
  const [batchTargetCount, setBatchTargetCount] = useState<number>(50);
  const [sendingCampaign, setSendingCampaign] = useState(false);
  const [campaignProgress, setCampaignProgress] = useState({
    sent: 0,
    failed: 0,
    dryRun: 0,
  });
  const stopRunnerRef = useRef(false);

  // Template editor & preview state
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [previewHtml, setPreviewHtml] = useState("");
  const [previewSubject, setPreviewSubject] = useState("");
  const [previewProspectId, setPreviewProspectId] = useState("");
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [testEmailTo, setTestEmailTo] = useState("");
  const [sendingTest, setSendingTest] = useState(false);
  const [savingTemplates, setSavingTemplates] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  // Quick preview modal for a prospect row
  const [modalPreview, setModalPreview] = useState<{
    subject: string;
    html: string;
    title: string;
  } | null>(null);

  const showToast = useCallback((type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 4500);
  }, []);

  const loadAllData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [leadsRes, newsletterRes, outreachRes, brevoRes] =
        await Promise.all([
          fetch("/api/admin/leads", { cache: "no-store" }),
          fetch("/api/admin/newsletter", { cache: "no-store" }),
          fetch("/api/admin/outreach", { cache: "no-store" }),
          fetch("/api/admin/brevo", { cache: "no-store" }),
        ]);

      if (leadsRes.status === 401 || outreachRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (leadsRes.ok) {
        const d = (await leadsRes.json()) as { leads: ContactLead[] };
        setLeads(d.leads || []);
      }

      if (newsletterRes.ok) {
        const n = (await newsletterRes.json()) as {
          subscribers: NewsletterSubscriber[];
          listId?: number;
          listName?: string;
        };
        setNewsletterSubscribers(n.subscribers || []);
        if (n.listId && n.listName) {
          setNewsletterListInfo({ id: n.listId, name: n.listName });
        }
      }

      if (outreachRes.ok) {
        const d = (await outreachRes.json()) as {
          stats: OutreachStats;
          prospects: OutreachProspect[];
          templates: EmailTemplateStep[];
          settings: OutreachSettings;
          logs: OutreachSendLog[];
          integrations: IntegrationStatus;
        };
        setStats(d.stats);
        setProspects(d.prospects || []);
        setTemplates(d.templates || []);
        setSettings(d.settings);
        setLogs(d.logs || []);
        setIntegrations(d.integrations);
      }

      if (brevoRes.ok) {
        const b = (await brevoRes.json()) as {
          connected: boolean;
          lists: BrevoListItem[];
          error?: string;
        };
        setBrevoConnected(b.connected);
        setBrevoLists(b.lists || []);
        setBrevoError(b.error || "");
        if (b.lists?.length && !selectedBrevoListId) {
          setSelectedBrevoListId(String(b.lists[0].id));
        }
      }
    } catch {
      showToast("err", "Failed to load dashboard data.");
    } finally {
      setRefreshing(false);
    }
  }, [selectedBrevoListId, showToast]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated: boolean;
          defaultPasswordActive?: boolean;
          integrations?: IntegrationStatus;
        };
        if (!mounted) return;
        setAuthenticated(Boolean(data.authenticated));
        setDefaultPasswordActive(Boolean(data.defaultPasswordActive));
        if (data.integrations) setIntegrations(data.integrations);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadAllData();
    }
  }, [authenticated, loadAllData]);

  const activeTemplate = useMemo(
    () => templates.find((t) => t.step === activeStep) || templates[0],
    [templates, activeStep]
  );

  const refreshTemplatePreview = useCallback(
    async (step: 1 | 2 | 3 | 4, override?: EmailTemplateStep, prospectId?: string) => {
      setLoadingPreview(true);
      try {
        const res = await fetch("/api/admin/outreach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "preview_email",
            step,
            templateOverride: override,
            prospectId: prospectId || undefined,
          }),
        });
        if (res.ok) {
          const d = (await res.json()) as { subject: string; html: string };
          setPreviewSubject(d.subject);
          setPreviewHtml(d.html);
        }
      } finally {
        setLoadingPreview(false);
      }
    },
    []
  );

  // Auth actions
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setAuthenticated(true);
        setPasswordInput("");
      } else {
        setLoginError(data.error || "Invalid password.");
      }
    } catch {
      setLoginError("Network error while logging in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  // Lead actions
  const updateLead = async (
    id: string,
    patch: { status?: LeadStatus; notes?: string }
  ) => {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      const data = (await res.json()) as { lead: ContactLead };
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      showToast("ok", "Lead updated.");
    } else {
      showToast("err", "Could not update lead.");
    }
  };

  const deleteLead = async (id: string) => {
    const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      showToast("ok", "Lead removed.");
    }
  };

  const exportLeadsCsv = () => {
    const header = "Name,Email,Phone,Service,Status,Date,Details\n";
    const esc = (s: string) => `"${String(s || "").replace(/"/g, '""')}"`;
    const body = leads
      .map((l) =>
        [l.name, l.email, l.phone, l.service, l.status, l.createdAt, l.details]
          .map(esc)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `katella-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Brevo sync
  const handleSyncBrevo = async () => {
    if (!selectedBrevoListId) return;
    setSyncingBrevo(true);
    try {
      const listObj = brevoLists.find(
        (l) => String(l.id) === selectedBrevoListId
      );
      const res = await fetch("/api/admin/brevo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listId: Number(selectedBrevoListId),
          listName: listObj?.name,
        }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        fetched?: number;
        added?: number;
        updated?: number;
        prospects?: OutreachProspect[];
        stats?: OutreachStats;
        settings?: OutreachSettings;
        error?: string;
      };
      if (res.ok && d.success) {
        if (Array.isArray(d.prospects)) setProspects(d.prospects);
        if (d.stats) setStats(d.stats);
        if (d.settings) setSettings(d.settings);
        showToast(
          "ok",
          `Synced ${d.fetched} contacts from Brevo (${d.added} new, ${d.updated} updated).`
        );
      } else {
        showToast("err", d.error || "Brevo sync failed.");
      }
    } finally {
      setSyncingBrevo(false);
    }
  };

  // Prospect CRUD
  const handleAddProspect = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add_prospect", prospect: newProspect }),
    });
    const d = (await res.json()) as { success?: boolean; error?: string };
    if (res.ok && d.success) {
      setNewProspect({
        email: "",
        firstName: "",
        businessName: "",
        businessType: "",
        problem: "",
        city: "",
      });
      setShowAddProspect(false);
      showToast("ok", "Prospect added to outreach queue.");
      await loadAllData();
    } else {
      showToast("err", d.error || "Could not add prospect.");
    }
  };

  const handleImportCsv = async () => {
    const rows = parseCsvText(csvText);
    if (rows.length === 0) {
      showToast("err", "No valid email rows found in CSV.");
      return;
    }
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "import_prospects", rows }),
    });
    const d = (await res.json()) as {
      success?: boolean;
      added?: number;
      error?: string;
    };
    if (res.ok && d.success) {
      setCsvText("");
      setShowCsvModal(false);
      showToast("ok", `Imported ${d.added} new prospects.`);
      await loadAllData();
    } else {
      showToast("err", d.error || "Import failed.");
    }
  };

  const updateProspect = async (
    id: string,
    patch: { status?: OutreachProspect["status"]; stage?: 0 | 1 | 2 | 3 | 4 }
  ) => {
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_prospect", id, ...patch }),
    });
    if (res.ok) {
      showToast("ok", "Prospect status updated.");
      await loadAllData();
    }
  };

  const deleteProspect = async (id: string) => {
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_prospect", id }),
    });
    if (res.ok) {
      setProspects((prev) => prev.filter((p) => p.id !== id));
      showToast("ok", "Prospect deleted.");
    }
  };

  const openProspectEmailPreview = async (p: OutreachProspect) => {
    const nextStep = Math.min(4, p.stage + 1) as 1 | 2 | 3 | 4;
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "preview_email",
        step: nextStep,
        prospectId: p.id,
      }),
    });
    if (res.ok) {
      const d = (await res.json()) as { subject: string; html: string };
      setModalPreview({
        title: `${p.businessName || p.email} — Step ${nextStep}`,
        subject: d.subject,
        html: d.html,
      });
    }
  };

  // Safe micro-batch daily campaign sender (never times out on Vercel!)
  const handleRunCampaign = async () => {
    if (sendingCampaign) return;
    setSendingCampaign(true);
    stopRunnerRef.current = false;
    setCampaignProgress({ sent: 0, failed: 0, dryRun: 0 });

    let totalSent = 0;
    let totalFailed = 0;
    let totalDryRun = 0;
    const targetCap = Math.min(
      Math.max(1, batchTargetCount),
      stats?.remainingToday ?? 400
    );

    try {
      while (!stopRunnerRef.current && totalSent + totalFailed < targetCap) {
        const chunk = Math.min(15, targetCap - (totalSent + totalFailed));
        const res = await fetch("/api/admin/outreach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "send_batch",
            mode: batchMode,
            batchSize: chunk,
          }),
        });
        if (!res.ok) {
          showToast("err", "Batch send stopped due to server error.");
          break;
        }
        const d = (await res.json()) as {
          sent: number;
          failed: number;
          dryRun: number;
          remainingToday: number;
          hasMoreDue: boolean;
        };
        totalSent += d.sent;
        totalFailed += d.failed;
        totalDryRun += d.dryRun;
        setCampaignProgress({
          sent: totalSent,
          failed: totalFailed,
          dryRun: totalDryRun,
        });

        if (!d.hasMoreDue || d.remainingToday <= 0 || d.sent + d.failed === 0) {
          break;
        }
      }

      if (totalSent === 0 && totalFailed === 0) {
        showToast(
          "err",
          "No eligible prospects due right now (or daily 400 limit reached)."
        );
      } else if (totalDryRun > 0) {
        showToast(
          "ok",
          `Simulated ${totalSent} emails (Dry-Run mode — connect Brevo or Resend API key to send live).`
        );
      } else {
        showToast(
          "ok",
          `Campaign finished: ${totalSent} sent${totalFailed ? `, ${totalFailed} failed` : ""}.`
        );
      }
      await loadAllData();
    } finally {
      setSendingCampaign(false);
    }
  };

  // Template actions
  const updateTemplateField = (
    field: keyof EmailTemplateStep,
    value: string | number
  ) => {
    setTemplates((prev) =>
      prev.map((t) => (t.step === activeStep ? { ...t, [field]: value } : t))
    );
  };

  const insertTokenInBody = (token: string) => {
    if (!activeTemplate) return;
    updateTemplateField("body", `${activeTemplate.body} ${token}`);
  };

  const handleSaveTemplates = async () => {
    setSavingTemplates(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save_templates", templates }),
      });
      if (res.ok) {
        showToast("ok", "All 4 sequence templates saved.");
      } else {
        showToast("err", "Failed to save templates.");
      }
    } finally {
      setSavingTemplates(false);
    }
  };

  const handleResetTemplates = async () => {
    const res = await fetch("/api/admin/outreach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset_templates" }),
    });
    if (res.ok) {
      const d = (await res.json()) as { templates: EmailTemplateStep[] };
      setTemplates(d.templates);
      showToast("ok", "Templates reset to Katella Digital defaults.");
    }
  };

  const handleSendTest = async () => {
    if (!testEmailTo.trim() || !activeTemplate) return;
    setSendingTest(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send_test",
          toEmail: testEmailTo.trim(),
          step: activeStep,
          templateOverride: activeTemplate,
          prospectId: previewProspectId || undefined,
        }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        provider?: string;
        error?: string;
      };
      if (res.ok && d.success) {
        showToast(
          "ok",
          d.provider === "dry-run"
            ? "Test simulated (Dry-Run — add Brevo or Resend API key to send real email)."
            : `Test email sent via ${d.provider?.toUpperCase()} to ${testEmailTo}!`
        );
      } else {
        showToast("err", d.error || "Test email failed.");
      }
    } finally {
      setSendingTest(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save_settings", settings }),
      });
      if (res.ok) {
        showToast("ok", "Outreach settings saved.");
        await loadAllData();
      } else {
        showToast("err", "Could not save settings.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleToggleAutoFollowUp = async () => {
    if (!settings) return;
    const nextEnabled = !settings.autoFollowUpEnabled;
    const updatedSettings = { ...settings, autoFollowUpEnabled: nextEnabled };
    setSettings(updatedSettings);
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_settings",
          settings: updatedSettings,
        }),
      });
      if (res.ok) {
        showToast(
          "ok",
          nextEnabled
            ? "Auto Follow-up Engine ACTIVATED (Day 3 → Day 7 → Day 15)."
            : "Auto Follow-up Engine paused."
        );
      } else {
        setSettings(settings);
        showToast("err", "Could not update Auto Follow-up toggle.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredLeads = useMemo(() => {
    const q = leadQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (leadStatusFilter !== "all" && l.status !== leadStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q) ||
        l.details.toLowerCase().includes(q)
      );
    });
  }, [leads, leadQuery, leadStatusFilter]);

  const handleSendManualEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualEmail.toEmail.trim()) return;
    setSendingManual(true);
    setManualResult(null);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send_manual",
          toEmail: manualEmail.toEmail.trim(),
          toName: manualEmail.toName.trim(),
          businessName: manualEmail.businessName.trim(),
          mode: manualEmail.mode,
          step: manualEmail.step,
          provider: manualEmail.provider,
          fromEmail: manualEmail.fromEmail.trim() || undefined,
          subject: manualEmail.subject,
          headline: manualEmail.headline,
          body: manualEmail.body,
        }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        provider?: string;
        fromEmail?: string;
        error?: string;
        stats?: OutreachStats;
        log?: OutreachSendLog;
      };
      if (res.ok && d.success) {
        if (d.stats) setStats(d.stats);
        if (d.log) setLogs((prev) => [d.log!, ...prev].slice(0, 120));
        const msg =
          d.provider === "dry-run"
            ? "Simulated (Dry-Run — no live API key active)."
            : `Email sent to ${manualEmail.toEmail.trim()} via ${String(d.provider || "").toUpperCase()} (${d.fromEmail || settings?.senderEmail || ""}).`;
        setManualResult({ ok: true, message: msg });
        showToast("ok", msg);
      } else {
        const errMsg = d.error || "Failed to send manual email.";
        setManualResult({ ok: false, message: errMsg });
        showToast("err", errMsg);
      }
    } finally {
      setSendingManual(false);
    }
  };

  const handleSendSingleFollowUp = async (
    prospect: OutreachProspect,
    stepOverride?: 1 | 2 | 3 | 4
  ) => {
    setSendingProspectId(prospect.id);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send_single_prospect",
          prospectId: prospect.id,
          stepOverride,
          expectedStage: stepOverride ? undefined : prospect.stage,
        }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        provider?: string;
        step?: number;
        error?: string;
        prospect?: OutreachProspect;
        stats?: OutreachStats;
        log?: OutreachSendLog;
      };
      if (d.prospect) {
        setProspects((prev) =>
          prev.map((p) => (p.id === d.prospect!.id ? d.prospect! : p))
        );
        setSelectedProspectIds((prev) =>
          prev.filter((id) => id !== d.prospect!.id)
        );
      }
      if (d.stats) setStats(d.stats);
      if (d.log) setLogs((prev) => [d.log!, ...prev].slice(0, 120));

      if (res.ok && d.success) {
        const targetName = prospect.businessName || prospect.email;
        if (d.step === 1) {
          showToast(
            "ok",
            `Sent Email 1 to ${targetName} — moved to Auto Follow-up List (Day 3 / 7 / 15).`
          );
        } else {
          const label = `Follow-up #${(d.step || 2) - 1}`;
          showToast(
            "ok",
            `Sent ${label} to ${targetName} via ${String(d.provider || "").toUpperCase()}.`
          );
        }
      } else {
        showToast("err", d.error || "Instant send failed.");
      }
    } finally {
      setSendingProspectId(null);
    }
  };

  const filteredNewsletterSubscribers = useMemo(() => {
    const q = newsletterQuery.trim().toLowerCase();
    if (!q) return newsletterSubscribers;
    return newsletterSubscribers.filter(
      (s) =>
        s.email.toLowerCase().includes(q) ||
        s.source.toLowerCase().includes(q)
    );
  }, [newsletterSubscribers, newsletterQuery]);

  const handleSyncNewsletterFromBrevo = async () => {
    setSyncingNewsletter(true);
    try {
      const res = await fetch("/api/admin/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_brevo" }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        fetched?: number;
        added?: number;
        subscribers?: NewsletterSubscriber[];
        error?: string;
      };
      if (res.ok && d.success) {
        if (d.subscribers) setNewsletterSubscribers(d.subscribers);
        showToast(
          "ok",
          `Synced Brevo List #${newsletterListInfo.id} (${newsletterListInfo.name}): ${d.fetched ?? 0} total, ${d.added ?? 0} new.`
        );
      } else {
        showToast("err", d.error || "Failed to sync newsletter list.");
      }
    } finally {
      setSyncingNewsletter(false);
    }
  };

  const handleMoveNewsletterToOutreach = async (subscriberId?: string) => {
    setMovingNewsletter(true);
    try {
      const res = await fetch("/api/admin/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "move_to_outreach", subscriberId }),
      });
      const d = (await res.json()) as {
        success?: boolean;
        added?: number;
        skipped?: number;
        error?: string;
      };
      if (res.ok && d.success) {
        showToast(
          "ok",
          `Added ${d.added ?? 0} subscriber(s) to Outreach Queue (${d.skipped ?? 0} already in queue).`
        );
        await loadAllData();
      } else {
        showToast("err", d.error || "Failed to add to outreach queue.");
      }
    } finally {
      setMovingNewsletter(false);
    }
  };

  const handleDeleteNewsletterSubscriber = async (id: string) => {
    const res = await fetch(
      `/api/admin/newsletter?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setNewsletterSubscribers((prev) => prev.filter((s) => s.id !== id));
      showToast("ok", "Subscriber removed from dashboard.");
    }
  };

  const handleExportNewsletterCsv = () => {
    const header = "email,source,brevo_list_id,brevo_synced,subscribed_at\n";
    const rows = newsletterSubscribers
      .map(
        (s) =>
          `"${s.email}","${s.source}",${s.brevoListId},${s.brevoSynced},"${s.subscribedAt}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `katella-newsletter-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuickEmailSubscriber = (sub: NewsletterSubscriber) => {
    setManualEmail((prev) => ({
      ...prev,
      toEmail: sub.email,
      toName: sub.email.split("@")[0] || "",
      businessName: "",
    }));
    setShowManualComposer(true);
    setActiveTab("outreach");
  };

  const stageCounts = useMemo(() => {
    const nowMs = Date.now();
    let stage0 = 0;
    let stage1 = 0;
    let stage2 = 0;
    let stage3 = 0;
    let stage4 = 0;
    let due = 0;
    let replied = 0;

    for (const p of prospects) {
      if (p.status === "replied") {
        replied++;
        continue;
      }
      if (p.status === "unsubscribed") {
        continue;
      }
      if (p.status === "completed" || p.stage >= 4) {
        stage4++;
        continue;
      }
      if (p.stage === 0) stage0++;
      else if (p.stage === 1) stage1++;
      else if (p.stage === 2) stage2++;
      else if (p.stage === 3) stage3++;

      if (
        p.status === "active" &&
        p.stage >= 1 &&
        p.stage < 4 &&
        p.nextFollowUpAt &&
        new Date(p.nextFollowUpAt).getTime() <= nowMs
      ) {
        due++;
      }
    }

    const inFollowUp = stage1 + stage2 + stage3;
    return { stage0, stage1, stage2, stage3, stage4, inFollowUp, due, replied };
  }, [prospects]);

  const filteredProspects = useMemo(() => {
    const q = prospectQuery.trim().toLowerCase();
    const nowMs = Date.now();
    const matches = prospects.filter((p) => {
      if (prospectStageFilter === "stage0") {
        if (p.status !== "active" || p.stage !== 0) return false;
      } else if (prospectStageFilter === "followup_queue") {
        if (p.status !== "active" || p.stage < 1 || p.stage >= 4) return false;
      } else if (prospectStageFilter === "stage1") {
        if (p.status !== "active" || p.stage !== 1) return false;
      } else if (prospectStageFilter === "stage2") {
        if (p.status !== "active" || p.stage !== 2) return false;
      } else if (prospectStageFilter === "stage3") {
        if (p.status !== "active" || p.stage !== 3) return false;
      } else if (prospectStageFilter === "stage4") {
        if (p.status !== "completed" && p.stage < 4) return false;
      } else if (prospectStageFilter === "due") {
        if (
          p.status !== "active" ||
          p.stage < 1 ||
          p.stage >= 4 ||
          !p.nextFollowUpAt ||
          new Date(p.nextFollowUpAt).getTime() > nowMs
        ) {
          return false;
        }
      } else if (prospectStageFilter === "replied") {
        if (p.status !== "replied") return false;
      }

      if (!q) return true;
      return (
        p.email.toLowerCase().includes(q) ||
        p.businessName.toLowerCase().includes(q) ||
        p.businessType.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.firstName.toLowerCase().includes(q)
      );
    });

    if (
      prospectStageFilter === "followup_queue" ||
      prospectStageFilter === "due"
    ) {
      return [...matches].sort((a, b) => {
        const ta = a.nextFollowUpAt
          ? new Date(a.nextFollowUpAt).getTime()
          : Number.MAX_SAFE_INTEGER;
        const tb = b.nextFollowUpAt
          ? new Date(b.nextFollowUpAt).getTime()
          : Number.MAX_SAFE_INTEGER;
        return ta - tb;
      });
    }

    return matches;
  }, [prospects, prospectQuery, prospectStageFilter]);

  const PAGE_SIZE_OPTIONS = [20, 50, 100, 200] as const;
  const totalProspectPages = Math.max(
    1,
    Math.ceil(filteredProspects.length / prospectsPerPage)
  );
  const safeProspectPage = Math.min(
    Math.max(1, prospectPage),
    totalProspectPages
  );
  const pageStartIdx = (safeProspectPage - 1) * prospectsPerPage;
  const paginatedProspects = useMemo(
    () =>
      filteredProspects.slice(pageStartIdx, pageStartIdx + prospectsPerPage),
    [filteredProspects, pageStartIdx, prospectsPerPage]
  );

  const selectedIdSet = useMemo(
    () => new Set(selectedProspectIds),
    [selectedProspectIds]
  );

  const isProspectEligible = (p: OutreachProspect) => {
    if (p.status === "unsubscribed" || p.status === "replied" || p.stage >= 4) {
      return false;
    }
    if (prospectStageFilter === "stage0") {
      return p.status === "active" && p.stage === 0;
    }
    if (
      prospectStageFilter === "followup_queue" ||
      prospectStageFilter === "due"
    ) {
      return (
        p.status === "active" &&
        p.stage >= 1 &&
        p.stage < 4 &&
        Boolean(p.nextFollowUpAt) &&
        new Date(p.nextFollowUpAt!).getTime() <= Date.now()
      );
    }
    return true;
  };

  const eligibleOnPage = useMemo(
    () => paginatedProspects.filter(isProspectEligible),
    [paginatedProspects, prospectStageFilter]
  );

  const allEligibleOnPageSelected =
    eligibleOnPage.length > 0 &&
    eligibleOnPage.every((p) => selectedIdSet.has(p.id));

  const switchProspectQueue = (
    nextFilter:
      | "stage0"
      | "followup_queue"
      | "due"
      | "stage1"
      | "stage2"
      | "stage3"
      | "stage4"
      | "replied"
      | "all"
  ) => {
    setProspectStageFilter(nextFilter);
    setProspectPage(1);
    setSelectedProspectIds([]);
  };

  const toggleProspectSelection = (id: string) => {
    setSelectedProspectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectPage = () => {
    if (allEligibleOnPageSelected) {
      const pageIds = new Set(eligibleOnPage.map((p) => p.id));
      setSelectedProspectIds((prev) => prev.filter((id) => !pageIds.has(id)));
    } else {
      setSelectedProspectIds((prev) => {
        const merged = new Set(prev);
        for (const p of eligibleOnPage) merged.add(p.id);
        return Array.from(merged);
      });
    }
  };

  const selectQuickCount = (count: number) => {
    setProspectsPerPage(count);
    setProspectPage(1);
    const eligible = filteredProspects
      .filter(isProspectEligible)
      .slice(0, count)
      .map((p) => p.id);
    setSelectedProspectIds(eligible);
    if (eligible.length > 0) {
      showToast(
        "ok",
        prospectStageFilter === "stage0"
          ? `Selected ${eligible.length} fresh contacts for Email 1.`
          : `Selected ${eligible.length} due follow-ups.`
      );
    } else {
      showToast(
        "err",
        prospectStageFilter === "followup_queue"
          ? "No follow-ups are due right now — scheduled contacts send automatically on Day 3 / 7 / 15."
          : "No eligible prospects available in this view."
      );
    }
  };

  const handleSendSelectedStepByStep = async (
    overrideIds?: string[],
    overrideMode?: "initial_only" | "due_followups" | "any"
  ) => {
    const queue = overrideIds ? [...overrideIds] : [...selectedProspectIds];
    if (queue.length === 0 || sendingSelected) return;

    const sendMode: "initial_only" | "due_followups" | "any" =
      overrideMode ||
      (prospectStageFilter === "stage0"
        ? "initial_only"
        : prospectStageFilter === "followup_queue" ||
            prospectStageFilter === "due"
          ? "due_followups"
          : "any");

    stopSelectedRef.current = false;
    setSendingSelected(true);
    setSelectedProgress({ done: 0, total: queue.length, sent: 0, failed: 0 });

    let done = 0;
    let totalSent = 0;
    let totalFailed = 0;
    const CHUNK_SIZE = 5;

    try {
      for (let i = 0; i < queue.length; i += CHUNK_SIZE) {
        if (stopSelectedRef.current) {
          showToast(
            "ok",
            `Paused after sending ${totalSent} of ${queue.length} selected emails.`
          );
          break;
        }
        const chunk = queue.slice(i, i + CHUNK_SIZE);
        const res = await fetch("/api/admin/outreach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "send_selected_chunk",
            prospectIds: chunk,
            mode: sendMode,
          }),
        });
        const d = (await res.json()) as {
          success?: boolean;
          sent?: number;
          failed?: number;
          updatedProspects?: OutreachProspect[];
          logs?: OutreachSendLog[];
          stats?: OutreachStats;
          error?: string;
        };

        if (!res.ok) {
          showToast("err", d.error || "Chunk send failed.");
          break;
        }

        totalSent += d.sent ?? 0;
        totalFailed += d.failed ?? 0;
        done += chunk.length;
        setSelectedProgress({
          done,
          total: queue.length,
          sent: totalSent,
          failed: totalFailed,
        });

        if (d.updatedProspects?.length) {
          const map = new Map(d.updatedProspects.map((p) => [p.id, p]));
          setProspects((prev) => prev.map((p) => map.get(p.id) || p));
        }
        if (d.logs?.length) {
          setLogs((prev) => [...d.logs!, ...prev].slice(0, 120));
        }
        if (d.stats) setStats(d.stats);

        const chunkSet = new Set(chunk);
        setSelectedProspectIds((prev) => prev.filter((id) => !chunkSet.has(id)));
      }

      if (!stopSelectedRef.current) {
        if (sendMode === "initial_only") {
          showToast(
            "ok",
            `Sent Email 1 to ${totalSent} contacts — moved automatically to Auto Follow-up List (Day 3 / 7 / 15)!${totalFailed > 0 ? ` (${totalFailed} failed)` : ""}`
          );
        } else {
          showToast(
            "ok",
            `Sent ${totalSent} follow-up emails${totalFailed > 0 ? `, ${totalFailed} failed` : ""}.`
          );
        }
      }
    } catch {
      showToast("err", "Network error during step-by-step sending.");
    } finally {
      setSendingSelected(false);
    }
  };

  const prospectPageNumbers = useMemo(() => {
    const pages: Array<number | "ellipsis"> = [];
    if (totalProspectPages <= 7) {
      for (let i = 1; i <= totalProspectPages; i++) pages.push(i);
      return pages;
    }
    pages.push(1);
    const start = Math.max(2, safeProspectPage - 1);
    const end = Math.min(totalProspectPages - 1, safeProspectPage + 1);
    if (start > 2) pages.push("ellipsis");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalProspectPages - 1) pages.push("ellipsis");
    pages.push(totalProspectPages);
    return pages;
  }, [safeProspectPage, totalProspectPages]);

  const handleJumpToPage = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(pageJumpInput);
    if (Number.isFinite(n) && n >= 1) {
      setProspectPage(Math.min(Math.max(1, Math.round(n)), totalProspectPages));
      setPageJumpInput("");
    }
  };

  const newLeadsCount = useMemo(
    () => leads.filter((l) => l.status === "new").length,
    [leads]
  );

  // Loading state
  if (authLoading) {
    return (
      <div className="kd-admin-page min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF4D73]" />
      </div>
    );
  }

  // Login Screen
  if (!authenticated) {
    return (
      <div className="kd-admin-page min-h-screen flex items-center justify-center px-5 py-16">
        <div className="kd-obsidian-card kd-keep-dark w-full max-w-md rounded-3xl p-8 sm:p-10 space-y-6">
          <div className="space-y-3 text-center">
            <div className="flex justify-center">
              <BrandLogo size="lg" forceDarkSurface />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF8CA4] pt-1">
              Command Center
            </p>
            <h1 className="font-display font-extrabold text-2xl text-white tracking-tight">
              Leads &amp; Email Outreach Admin
            </h1>
            <p className="text-xs text-white/65 leading-relaxed">
              Sign in to manage inbound website leads, newsletter subscribers,
              Brevo lists, and domain outreach campaigns.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter dashboard password"
                  className="w-full rounded-xl border border-white/15 bg-[#060000]/65 pl-4 pr-11 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/55 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="rounded-xl border border-[#FF4D73]/40 bg-[#C71F42]/20 px-3.5 py-2 text-xs text-[#FF9AB0]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="kd-cta-glow w-full rounded-full py-3.5 text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" /> Unlock Dashboard
                </>
              )}
            </button>
          </form>

          {defaultPasswordActive && (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-[11px] text-amber-200/90 leading-relaxed">
              <strong>Temporary Password Active:</strong> Set your permanent{" "}
              <code className="text-white">ADMIN_PASSWORD</code> in Vercel
              Environment Variables whenever you&apos;re ready to rotate access.
            </div>
          )}

          <div className="text-center pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to katelladigital.com
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const dailyPct = stats
    ? Math.min(100, Math.round((stats.sentToday / stats.dailyLimit) * 100))
    : 0;

  const sidebarItems: Array<{
    id: AdminTab;
    label: string;
    subtitle: string;
    badge?: number;
    icon: typeof Inbox;
  }> = [
    {
      id: "leads",
      label: "Leads Inbox",
      subtitle: "Contact & service forms",
      badge: leads.length,
      icon: Inbox,
    },
    {
      id: "newsletter",
      label: "Newsletter",
      subtitle: `Brevo #${newsletterListInfo.id} list`,
      badge: newsletterSubscribers.length,
      icon: Mail,
    },
    {
      id: "outreach",
      label: "Email Outreach",
      subtitle: "Brevo sync & pipeline",
      badge: prospects.length,
      icon: Send,
    },
    {
      id: "sequence",
      label: "Sequence Tracker",
      subtitle: "Sent, queued & follow-ups",
      badge: stageCounts.inFollowUp,
      icon: ListChecks,
    },
    {
      id: "logs",
      label: "Send Logs",
      subtitle: "Delivery history",
      badge: logs.length,
      icon: Activity,
    },
    {
      id: "settings",
      label: "API & Domain Mail",
      subtitle: "Senders & automation",
      icon: Settings,
    },
  ];

  const activeNavMeta =
    sidebarItems.find((item) => item.id === activeTab) || sidebarItems[0];

  return (
    <div className="kd-admin-page kd-keep-dark min-h-screen w-full overflow-x-hidden flex flex-col lg:flex-row">
      {/* Mobile Header Bar */}
      <header className="lg:hidden sticky top-0 z-40 border-b border-white/12 bg-[#080103]/92 backdrop-blur-2xl px-4 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open menu"
            className="h-9 w-9 rounded-xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Link href="/" className="shrink-0">
            <BrandLogo size="sm" forceDarkSurface />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => void loadAllData()}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </header>

      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Left Navigation Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[272px] shrink-0 border-r border-white/12 bg-[#080103]/95 backdrop-blur-2xl flex flex-col transition-transform duration-200 ${
          mobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar Brand Logo Header */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-2">
          <Link href="/" className="block" title="Back to katelladigital.com">
            <BrandLogo size="md" forceDarkSurface />
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#FF8CA4] mt-2">
              Command Center
            </p>
          </Link>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close menu"
            className="lg:hidden h-8 w-8 rounded-lg border border-white/12 bg-white/[0.05] flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Vertical Menu List */}
        <nav
          aria-label="Dashboard sections"
          className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1.5"
        >
          <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Workspace
          </p>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition-all cursor-pointer border ${
                  active
                    ? "bg-gradient-to-r from-[#E81C49]/95 to-[#B81337]/90 border-[#FF6B8A]/60 text-white shadow-[0_10px_26px_rgba(232,28,73,0.35)]"
                    : "bg-transparent border-transparent text-white/72 hover:text-white hover:bg-white/[0.06] hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-white/[0.06] text-[#FF8CA4]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-tight truncate">
                      {item.label}
                    </p>
                    <p
                      className={`text-[11px] truncate mt-0.5 ${
                        active ? "text-white/80" : "text-white/45"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {typeof item.badge === "number" && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white/[0.08] text-white/70"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Bottom Status & Actions */}
        <div className="p-4 border-t border-white/10 space-y-3 bg-[#050001]/60">
          {integrations && (
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between text-white/65">
                <span>Brevo API</span>
                <span
                  className={
                    brevoConnected
                      ? "text-emerald-300 font-semibold"
                      : "text-amber-300 font-semibold"
                  }
                >
                  {brevoConnected ? `Connected (${brevoLists.length})` : "Missing"}
                </span>
              </div>
              <div className="flex items-center justify-between text-white/65">
                <span>
                  {integrations.storageMode === "mysql"
                    ? "Hostinger MySQL"
                    : "Upstash Redis"}
                </span>
                <span
                  className={
                    integrations.storageMode === "mysql" ||
                    integrations.storageMode === "upstash-redis"
                      ? "text-emerald-300 font-semibold"
                      : "text-amber-300 font-semibold"
                  }
                >
                  {integrations.storageMode === "mysql" ||
                  integrations.storageMode === "upstash-redis"
                    ? "Persistent"
                    : "Local"}
                </span>
              </div>
              <div className="flex items-center justify-between text-white/65">
                <span>Auto-Send Cron</span>
                <span
                  className={
                    settings?.autoFollowUpEnabled
                      ? "text-emerald-300 font-semibold"
                      : "text-amber-300 font-semibold"
                  }
                >
                  {settings?.autoFollowUpEnabled ? "Active" : "Paused"}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] hover:bg-white/[0.1] px-3 py-2 text-xs font-medium text-white/85 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FF4D73]/35 bg-[#C71F42]/18 hover:bg-[#C71F42]/35 px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 sm:max-w-md">
          <div
            className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-2xl flex items-center gap-2.5 ${
              toast.type === "ok"
                ? "border-emerald-400/40 bg-[#071810]/95 text-emerald-200"
                : "border-[#FF4D73]/50 bg-[#23040b]/95 text-[#FFB3C3]"
            }`}
          >
            {toast.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            ) : (
              <X className="h-4 w-4 text-[#FF4D73] shrink-0" />
            )}
            <span>{toast.msg}</span>
          </div>
        </div>
      )}

      {/* Right Main Content Area */}
      <main className="flex-1 min-w-0 px-3 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 pb-32 lg:pb-16 space-y-4 sm:space-y-5 lg:space-y-6">
        {/* Desktop Active View Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF8CA4]">
              Katella Digital · {activeNavMeta.subtitle}
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-0.5">
              {activeNavMeta.label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAllData()}
              disabled={refreshing}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh Data
            </button>
          </div>
        </div>

        {/* Top KPI Metrics Row */}
        <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab("leads")}
            className="kd-obsidian-card rounded-2xl p-4 text-left hover:border-[#E81C49]/50 transition-colors cursor-pointer"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Website Leads
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                {leads.length}
              </span>
              {newLeadsCount > 0 && (
                <span className="rounded-full bg-[#E81C49]/25 border border-[#E81C49]/50 px-2 py-0.5 text-[10px] font-bold text-[#FF8CA4]">
                  {newLeadsCount} new
                </span>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("newsletter")}
            className="kd-obsidian-card rounded-2xl p-4 text-left hover:border-[#E81C49]/50 transition-colors cursor-pointer"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Newsletter List
            </p>
            <p className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
              {newsletterSubscribers.length}
            </p>
            <p className="mt-1 text-[11px] text-white/50 truncate">
              Brevo #{newsletterListInfo.id}
            </p>
          </button>

          <div className="kd-obsidian-card rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Sent Today
            </p>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
                {stats?.sentToday ?? 0}
              </span>
              <span className="text-xs text-white/50">
                / {stats?.dailyLimit ?? 400}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF3363] to-[#C71F42] transition-all"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("outreach")}
            className="kd-obsidian-card rounded-2xl p-4 text-left hover:border-[#E81C49]/50 transition-colors cursor-pointer"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Outreach List
            </p>
            <p className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
              {stats?.totalProspects ?? 0}
            </p>
            <p className="mt-1 text-[11px] text-white/50">
              {stats?.queuedNew ?? 0} queued new
            </p>
          </button>

          <div className="kd-obsidian-card rounded-2xl p-4 col-span-2 xl:col-span-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              Replied / Done
            </p>
            <p className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-emerald-400 tabular-nums">
              {stats?.replied ?? 0}
              <span className="text-sm font-medium text-white/45 ml-2">
                / {stats?.completed ?? 0} done
              </span>
            </p>
          </div>
        </div>

        {/* ==================== TAB 1: LEADS INBOX ==================== */}
        {activeTab === "leads" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-[220px] max-w-md">
                  <Search className="h-4 w-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={leadQuery}
                    onChange={(e) => setLeadQuery(e.target.value)}
                    placeholder="Search leads by name, email, service..."
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                  />
                </div>
                <select
                  value={leadStatusFilter}
                  onChange={(e) => setLeadStatusFilter(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0e0205] px-3.5 py-2.5 text-xs font-semibold text-white focus:border-[#E81C49] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  {LEAD_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={exportLeadsCsv}
                disabled={leads.length === 0}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" /> Export Leads CSV
              </button>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="kd-obsidian-card rounded-3xl p-12 text-center space-y-3">
                <Inbox className="h-10 w-10 text-[#FF4D73] mx-auto opacity-80" />
                <h2 className="font-display font-bold text-xl text-white">
                  No contact submissions yet
                </h2>
                <p className="text-sm text-white/60 max-w-md mx-auto">
                  Whenever a visitor submits the Contact Form or Service Inquiry
                  form on katelladigital.com, their full lead details will
                  appear right here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLeads.map((lead) => {
                  const statusMeta =
                    LEAD_STATUS_OPTIONS.find((o) => o.value === lead.status) ||
                    LEAD_STATUS_OPTIONS[0];
                  const expanded = expandedLeadId === lead.id;
                  const noteVal =
                    noteDrafts[lead.id] !== undefined
                      ? noteDrafts[lead.id]
                      : lead.notes;

                  return (
                    <div
                      key={lead.id}
                      className="kd-obsidian-card rounded-2xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display font-bold text-lg text-white">
                              {lead.name}
                            </h3>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusMeta.badge}`}
                            >
                              {statusMeta.label}
                            </span>
                            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-white/80">
                              {lead.service}
                            </span>
                          </div>
                          <p className="text-xs text-white/60">
                            {lead.email} · {lead.phone} ·{" "}
                            {formatDateShort(lead.createdAt)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              void updateLead(lead.id, {
                                status: e.target.value as LeadStatus,
                              })
                            }
                            className="rounded-lg border border-white/15 bg-[#0e0205] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            {LEAD_STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <a
                            href={`mailto:${lead.email}?subject=${encodeURIComponent(
                              `Re: Your ${lead.service} inquiry — Katella Digital`
                            )}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] px-3 py-1.5 text-xs font-medium text-white"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#FF4D73]" />{" "}
                            Email
                          </a>

                          {lead.phone && lead.phone !== "Not provided" && (
                            <a
                              href={`https://wa.me/${lead.phone.replace(
                                /[^\d]/g,
                                ""
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366]/40 bg-[#25D366]/15 hover:bg-[#25D366]/25 px-3 py-1.5 text-xs font-medium text-emerald-200"
                            >
                              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedLeadId(expanded ? null : lead.id)
                            }
                            className="rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
                          >
                            {expanded ? "Hide Notes" : "Notes"}
                          </button>

                          <button
                            type="button"
                            onClick={() => void deleteLead(lead.id)}
                            aria-label="Delete lead"
                            className="h-8 w-8 rounded-lg border border-white/12 bg-white/[0.04] hover:border-[#FF4D73]/60 hover:bg-[#C71F42]/20 flex items-center justify-center text-white/60 hover:text-white cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#060000]/45 p-4 text-sm text-white/80 whitespace-pre-wrap leading-relaxed">
                        {lead.details}
                      </div>

                      {expanded && (
                        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                          <input
                            type="text"
                            value={noteVal}
                            onChange={(e) =>
                              setNoteDrafts((prev) => ({
                                ...prev,
                                [lead.id]: e.target.value,
                              }))
                            }
                            placeholder="Add internal follow-up notes (call outcome, budget, next step)..."
                            className="flex-1 rounded-xl border border-white/15 bg-[#060000]/60 px-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              void updateLead(lead.id, { notes: noteVal })
                            }
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E81C49] hover:bg-[#ff2b59] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                          >
                            <Save className="h-3.5 w-3.5" /> Save Note
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 1.5: NEWSLETTER SUBSCRIBERS ==================== */}
        {activeTab === "newsletter" && (
          <div className="space-y-5">
            <div className="kd-obsidian-card rounded-3xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                  Dedicated Brevo List #{newsletterListInfo.id}
                </p>
                <h2 className="font-display font-bold text-xl text-white mt-0.5">
                  {newsletterListInfo.name} ({newsletterSubscribers.length})
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  Every footer newsletter signup and website contact/service
                  form submission automatically saves here and syncs directly
                  into Brevo List #{newsletterListInfo.id} (
                  {newsletterListInfo.name}) for future marketing campaigns.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSyncNewsletterFromBrevo}
                  disabled={syncingNewsletter}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
                >
                  {syncingNewsletter ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CloudDownload className="h-3.5 w-3.5 text-[#FF8CA4]" />
                  )}
                  Sync Brevo #{newsletterListInfo.id}
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveNewsletterToOutreach()}
                  disabled={
                    movingNewsletter || newsletterSubscribers.length === 0
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E81C49] hover:bg-[#ff2b59] px-4 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                >
                  {movingNewsletter ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  Add All to Outreach Queue
                </button>
                <button
                  type="button"
                  onClick={handleExportNewsletterCsv}
                  disabled={newsletterSubscribers.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="relative max-w-md">
              <Search className="h-4 w-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={newsletterQuery}
                onChange={(e) => setNewsletterQuery(e.target.value)}
                placeholder="Search newsletter subscribers by email..."
                className="w-full rounded-full border border-white/15 bg-white/[0.05] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
              />
            </div>

            {filteredNewsletterSubscribers.length === 0 ? (
              <div className="kd-obsidian-card rounded-3xl p-10 text-center space-y-2">
                <Mail className="h-9 w-9 text-[#FF8CA4]/70 mx-auto" />
                <p className="text-base font-semibold text-white">
                  No newsletter subscribers yet
                </p>
                <p className="text-xs text-white/55 max-w-md mx-auto">
                  When visitors subscribe from your website footer, they will
                  appear here instantly and be added to Brevo List #
                  {newsletterListInfo.id} ({newsletterListInfo.name}).
                </p>
              </div>
            ) : (
              <div className="kd-obsidian-card rounded-3xl overflow-hidden">
                {/* Mobile Card View */}
                <div className="md:hidden divide-y divide-white/[0.08]">
                  {filteredNewsletterSubscribers.map((sub, idx) => (
                    <div key={sub.id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-mono text-white/45">
                            #{idx + 1} · {formatDateShort(sub.subscribedAt)}
                          </p>
                          <p className="text-sm font-semibold text-white break-all mt-0.5">
                            {sub.email}
                          </p>
                          <p className="text-[11px] text-white/55 mt-0.5">
                            {sub.source}
                          </p>
                        </div>
                        {sub.brevoSynced ? (
                          <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            Brevo #{sub.brevoListId}
                          </span>
                        ) : (
                          <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                            Local
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleQuickEmailSubscriber(sub)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] py-2 text-xs font-semibold text-white cursor-pointer"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#FF8CA4]" />
                          Email
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleMoveNewsletterToOutreach(sub.id)
                          }
                          disabled={movingNewsletter}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E81C49]/40 bg-[#E81C49]/15 py-2 text-xs font-semibold text-[#FF8CA4] cursor-pointer disabled:opacity-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Outreach
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteNewsletterSubscriber(sub.id)
                          }
                          aria-label="Remove subscriber"
                          className="h-9 w-9 rounded-xl border border-white/12 bg-white/[0.04] flex items-center justify-center text-white/60 hover:text-red-300 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03] text-[10px] font-mono uppercase tracking-[0.16em] text-white/50">
                        <th className="py-3.5 px-4">#</th>
                        <th className="py-3.5 px-4">Subscriber Email</th>
                        <th className="py-3.5 px-4">Source</th>
                        <th className="py-3.5 px-4">Brevo Sync</th>
                        <th className="py-3.5 px-4">Subscribed</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.07]">
                      {filteredNewsletterSubscribers.map((sub, idx) => (
                        <tr
                          key={sub.id}
                          className="hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="py-3.5 px-4 font-mono text-white/45">
                            #{idx + 1}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-white">
                            {sub.email}
                          </td>
                          <td className="py-3.5 px-4 text-white/65">
                            {sub.source}
                          </td>
                          <td className="py-3.5 px-4">
                            {sub.brevoSynced ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                Brevo #{sub.brevoListId}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                                Local Only
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-white/60 whitespace-nowrap">
                            {formatDateShort(sub.subscribedAt)}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleQuickEmailSubscriber(sub)}
                                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] px-2.5 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                              >
                                <Mail className="h-3 w-3 text-[#FF8CA4]" />
                                Email
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleMoveNewsletterToOutreach(sub.id)
                                }
                                disabled={movingNewsletter}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E81C49]/40 bg-[#E81C49]/15 hover:bg-[#E81C49]/30 px-2.5 py-1.5 text-[11px] font-semibold text-[#FF8CA4] cursor-pointer disabled:opacity-50"
                              >
                                <Plus className="h-3 w-3" />
                                Outreach
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteNewsletterSubscriber(sub.id)
                                }
                                aria-label="Remove subscriber"
                                className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] hover:bg-red-500/20 hover:border-red-400/40 p-1.5 text-white/55 hover:text-red-300 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: EMAIL OUTREACH & BREVO SYNC ==================== */}
        {activeTab === "outreach" && (
          <div className="space-y-5">
            {/* Minimal 3-Section Switcher for Clean Outreach Workflow */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#060000]/60 p-1.5">
              <div className="grid grid-cols-3 w-full sm:w-auto gap-1.5">
                <button
                  type="button"
                  onClick={() => setOutreachSection("campaign")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    outreachSection === "campaign"
                      ? "bg-gradient-to-r from-[#E81C49] to-[#C71F42] text-white shadow-[0_6px_18px_rgba(232,28,73,0.35)]"
                      : "text-white/65 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  Campaign &amp; Sync
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOutreachSection("new_queue");
                    switchProspectQueue("stage0");
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    outreachSection === "new_queue"
                      ? "bg-gradient-to-r from-[#E81C49] to-[#C71F42] text-white shadow-[0_6px_18px_rgba(232,28,73,0.35)]"
                      : "text-white/65 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  New Queue ({stageCounts.stage0.toLocaleString()})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOutreachSection("followups");
                    switchProspectQueue("followup_queue");
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    outreachSection === "followups"
                      ? "bg-gradient-to-r from-[#E81C49] to-[#C71F42] text-white shadow-[0_6px_18px_rgba(232,28,73,0.35)]"
                      : "text-white/65 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  Follow-ups ({stageCounts.inFollowUp.toLocaleString()})
                </button>
              </div>

              <div className="hidden lg:flex items-center gap-3 px-3 text-[11px] font-mono text-white/65">
                <span>
                  New:{" "}
                  <strong className="text-white">
                    {stats?.newSentToday ?? 0}/{stats?.dailyNewLimit ?? 200}
                  </strong>
                </span>
                <span className="text-white/25">·</span>
                <span>
                  Follow-up:{" "}
                  <strong className="text-white">
                    {stats?.followUpSentToday ?? 0}/
                    {stats?.dailyFollowUpLimit ?? 150}
                  </strong>
                </span>
                <span className="text-white/25">·</span>
                <span>
                  Due:{" "}
                  <strong className="text-[#FF4D73]">
                    {stats?.dueFollowUps ?? 0}
                  </strong>
                </span>
              </div>
            </div>

            {outreachSection === "campaign" && (
              <>
                {/* Top Dual Control Panels: Brevo List Sync + Daily 400/Day Campaign Runner */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Brevo Sync Card */}
              <div className="lg:col-span-5 kd-obsidian-card rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                      Brevo API Contact Sync
                    </p>
                    <h2 className="font-display font-bold text-lg text-white mt-0.5">
                      Pull Personalized Lists from Brevo
                    </h2>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      brevoConnected
                        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                        : "border-amber-400/40 bg-amber-500/15 text-amber-200"
                    }`}
                  >
                    {brevoConnected ? "Connected" : "API Pending"}
                  </span>
                </div>

                {brevoConnected ? (
                  <div className="space-y-3">
                    <select
                      value={selectedBrevoListId}
                      onChange={(e) => setSelectedBrevoListId(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0e0205] px-3.5 py-2.5 text-sm text-white focus:border-[#E81C49] focus:outline-none"
                    >
                      {brevoLists.map((list) => (
                        <option key={list.id} value={list.id}>
                          {list.name} ({list.totalSubscribers} contacts)
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => void handleSyncBrevo()}
                      disabled={syncingBrevo || !selectedBrevoListId}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/90 text-[#060000] px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {syncingBrevo ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Syncing
                          Brevo Contacts...
                        </>
                      ) : (
                        <>
                          <CloudDownload className="h-4 w-4" /> Sync Selected
                          List from Brevo
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/12 bg-[#060000]/50 p-4 text-xs text-white/70 leading-relaxed space-y-2">
                    <p>
                      {brevoError ||
                        "Add BREVO_API_KEY in Vercel Environment Variables to fetch your Brevo contact lists automatically."}
                    </p>
                    <p className="text-white/50">
                      Maps Brevo attributes:{" "}
                      <code className="text-[#FF8CA4]">
                        FIRSTNAME, BUSINESS_NAME/COMPANY, BUSINESS_TYPE/INDUSTRY,
                        PROBLEM/PAIN_POINT, CITY
                      </code>
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowManualComposer((v) => !v)}
                    className={`h-10 sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full border px-3 sm:px-3.5 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      showManualComposer
                        ? "border-[#FF6B8A] bg-[#E81C49] text-white shadow-[0_6px_20px_rgba(232,28,73,0.4)]"
                        : "border-[#E81C49]/45 bg-[#C71F42]/20 hover:bg-[#C71F42]/35 text-white"
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF8CA4]" />
                    <span>Manual Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTemplateEditorModal(true)}
                    className="h-10 sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full border border-white/18 bg-white/[0.06] hover:bg-white/[0.14] px-3 sm:px-3.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF8CA4]" />
                    <span>Edit 4-Step Copy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProspect((v) => !v)}
                    className="h-10 sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full border border-white/18 bg-white/[0.06] hover:bg-white/[0.14] px-3 sm:px-3.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 shrink-0 text-[#FF4D73]" />
                    <span>Add Prospect</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCsvModal(true)}
                    className="h-10 sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full border border-white/18 bg-white/[0.06] hover:bg-white/[0.14] px-3 sm:px-3.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5 shrink-0 text-[#FF4D73]" />
                    <span>Bulk CSV</span>
                  </button>
                </div>
              </div>

              {/* Daily Campaign Runner (400/day Domain Mail + 3 Follow-ups) */}
              <div className="lg:col-span-7 kd-obsidian-card rounded-3xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                      Daily Domain Mail Dispatcher · 3-Step Auto Follow-up
                    </p>
                    <h2 className="font-display font-bold text-lg text-white mt-0.5">
                      Send Personalized Outreach Campaign
                    </h2>
                  </div>

                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/80">
                    Remaining Today:{" "}
                    <strong className="text-[#FF4D73]">
                      {stats?.remainingToday ?? 400}
                    </strong>{" "}
                    / {stats?.dailyLimit ?? 400}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                      Queue Mode
                    </label>
                    <select
                      value={batchMode}
                      onChange={(e) =>
                        setBatchMode(
                          e.target.value as "auto" | "followups" | "new"
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0e0205] px-3 py-2.5 text-xs font-semibold text-white"
                    >
                      <option value="new">
                        Email 1 — New Prospects ({stats?.queuedNew ?? 0})
                      </option>
                      <option value="followups">
                        Due Follow-ups — Day 3/7/15 ({stats?.dueFollowUps ?? 0})
                      </option>
                      <option value="auto">
                        Combined (Due Follow-ups + Email 1)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1">
                      Emails to Send This Run
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={stats?.remainingToday || 400}
                      value={batchTargetCount}
                      onChange={(e) =>
                        setBatchTargetCount(
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3 py-2.5 text-xs font-semibold text-white"
                    />
                    <div className="mt-1.5 flex items-center gap-1">
                      {PAGE_SIZE_OPTIONS.map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setBatchTargetCount(n)}
                          className={`flex-1 rounded-md border py-1 font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                            batchTargetCount === n
                              ? "border-[#FF6B8A] bg-[#E81C49]/85 text-white"
                              : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white hover:bg-white/[0.1]"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end">
                    {sendingCampaign ? (
                      <button
                        type="button"
                        onClick={() => {
                          stopRunnerRef.current = true;
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/50 bg-amber-500/20 px-4 py-2.5 text-xs font-bold text-amber-200 cursor-pointer"
                      >
                        <Pause className="h-4 w-4" /> Stop Batch
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleRunCampaign()}
                        disabled={(stats?.remainingToday ?? 0) <= 0}
                        className="kd-cta-glow w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-40"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" /> Send
                        Campaign Batch
                      </button>
                    )}
                  </div>
                </div>

                {sendingCampaign && (
                  <div className="rounded-xl border border-[#E81C49]/40 bg-[#C71F42]/15 px-4 py-3 flex items-center justify-between text-xs text-white">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-[#FF4D73]" />
                      Streaming safe micro-batches (15/chunk)...
                    </span>
                    <span className="font-mono font-bold">
                      Sent: {campaignProgress.sent} · Failed:{" "}
                      {campaignProgress.failed}
                    </span>
                  </div>
                )}

                <p className="text-[11px] text-white/55 leading-relaxed">
                  Sending via{" "}
                  <strong className="text-white">
                    {integrations?.brevoConfigured &&
                    integrations?.resendConfigured
                      ? "Brevo API (300/day) + Resend API (100/day) Auto-Split"
                      : integrations?.brevoConfigured
                        ? "Brevo API (add RESEND_API_KEY for +100/day)"
                        : integrations?.resendConfigured
                          ? "Resend API (add BREVO_API_KEY for +300/day)"
                          : "Dry-Run Simulation (add BREVO_API_KEY & RESEND_API_KEY in Vercel)"}
                  </strong>{" "}
                  · Verified domain sender · Follow-ups #1, #2, and #3 schedule
                  automatically and stop immediately on reply or unsubscribe.
                </p>
              </div>
            </div>

            {/* Inline Add Single Prospect Form */}
            {showAddProspect && (
              <form
                onSubmit={handleAddProspect}
                className="kd-obsidian-card rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-white">
                    Add Personalized Business Prospect
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddProspect(false)}
                    className="text-white/50 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="email"
                    required
                    value={newProspect.email}
                    onChange={(e) =>
                      setNewProspect({ ...newProspect, email: e.target.value })
                    }
                    placeholder="Email * (owner@company.com)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                  <input
                    type="text"
                    value={newProspect.firstName}
                    onChange={(e) =>
                      setNewProspect({
                        ...newProspect,
                        firstName: e.target.value,
                      })
                    }
                    placeholder="First Name (e.g. Sarah)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                  <input
                    type="text"
                    required
                    value={newProspect.businessName}
                    onChange={(e) =>
                      setNewProspect({
                        ...newProspect,
                        businessName: e.target.value,
                      })
                    }
                    placeholder="Business Name * (e.g. Apex Dental)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                  <input
                    type="text"
                    required
                    value={newProspect.businessType}
                    onChange={(e) =>
                      setNewProspect({
                        ...newProspect,
                        businessType: e.target.value,
                      })
                    }
                    placeholder="Business Type * (e.g. Cosmetic Dentist)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                  <input
                    type="text"
                    value={newProspect.city}
                    onChange={(e) =>
                      setNewProspect({ ...newProspect, city: e.target.value })
                    }
                    placeholder="City (e.g. Anaheim, CA)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                  <input
                    type="text"
                    required
                    value={newProspect.problem}
                    onChange={(e) =>
                      setNewProspect({
                        ...newProspect,
                        problem: e.target.value,
                      })
                    }
                    placeholder="Observed Problem * (e.g. slow mobile site & no Maps SEO)"
                    className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E81C49] hover:bg-[#ff2b59] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add to Queue
                  </button>
                </div>
              </form>
            )}

            {/* Quick Manual Email & Domain Verification Test Composer */}
            {showManualComposer && (
              <form
                onSubmit={(e) => void handleSendManualEmail(e)}
                className="kd-obsidian-card rounded-3xl p-6 space-y-5 border-[#E81C49]/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                      Direct Manual Email · Brevo / Resend Live Test
                    </p>
                    <h3 className="font-display font-bold text-lg text-white mt-0.5">
                      Send a Manual Email or Test Your Verified Domain
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowManualComposer(false)}
                    className="h-8 w-8 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 mb-1">
                      Recipient Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={manualEmail.toEmail}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          toEmail: e.target.value,
                        })
                      }
                      placeholder="you@gmail.com"
                      className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 mb-1">
                      From Sender Email
                    </label>
                    <select
                      value={manualEmail.fromEmail}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          fromEmail: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0e0205] px-3.5 py-2.5 text-xs text-white focus:border-[#E81C49] focus:outline-none"
                    >
                      <option value="">
                        Auto Rotate (fazz / sabib / connect / team)
                      </option>
                      {(settings?.campaignSenderEmails?.length
                        ? settings.campaignSenderEmails
                        : [
                            "fazz@katelladigital.com",
                            "sabib@katelladigital.com",
                            "connect@katelladigital.com",
                            "team@katelladigital.com",
                          ]
                      ).map((addr) => (
                        <option key={addr} value={addr}>
                          {addr}
                        </option>
                      ))}
                      <option value="info@katelladigital.com">
                        info@katelladigital.com (Thank-You / Support)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 mb-1">
                      Recipient / Business Name
                    </label>
                    <input
                      type="text"
                      value={manualEmail.businessName}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          businessName: e.target.value,
                          toName: e.target.value,
                        })
                      }
                      placeholder="e.g. One Call Services"
                      className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-white/55 mb-1">
                      Email Provider
                    </label>
                    <select
                      value={manualEmail.provider}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          provider: e.target.value as "auto" | "brevo" | "resend",
                        })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0e0205] px-3.5 py-2.5 text-xs text-white focus:border-[#E81C49] focus:outline-none"
                    >
                      <option value="auto">Auto (Brevo + Resend)</option>
                      <option value="brevo">Brevo API Only</option>
                      <option value="resend">Resend API Only</option>
                    </select>
                  </div>
                </div>

                {/* Mode Switcher: Sequence Template vs Custom Message */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setManualEmail({ ...manualEmail, mode: "template" })
                    }
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      manualEmail.mode === "template"
                        ? "border-[#FF6B8A] bg-[#E81C49] text-white"
                        : "border-white/15 bg-white/[0.05] text-white/70 hover:text-white"
                    }`}
                  >
                    Use Sequence Template
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setManualEmail({ ...manualEmail, mode: "custom" })
                    }
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      manualEmail.mode === "custom"
                        ? "border-[#FF6B8A] bg-[#E81C49] text-white"
                        : "border-white/15 bg-white/[0.05] text-white/70 hover:text-white"
                    }`}
                  >
                    Write Custom Subject &amp; Message
                  </button>

                  {manualEmail.mode === "template" && (
                    <select
                      value={manualEmail.step}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          step: Number(e.target.value) as 1 | 2 | 3 | 4,
                        })
                      }
                      className="rounded-full border border-white/15 bg-[#0e0205] px-3.5 py-1.5 text-xs text-white focus:border-[#E81C49] focus:outline-none"
                    >
                      <option value={1}>Step 1 · Initial Outreach</option>
                      <option value={2}>Step 2 · Follow-up #1</option>
                      <option value={3}>Step 3 · Follow-up #2</option>
                      <option value={4}>Step 4 · Follow-up #3 (Final)</option>
                    </select>
                  )}
                </div>

                {manualEmail.mode === "custom" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={manualEmail.subject}
                        onChange={(e) =>
                          setManualEmail({
                            ...manualEmail,
                            subject: e.target.value,
                          })
                        }
                        placeholder="Email Subject *"
                        className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={manualEmail.headline}
                        onChange={(e) =>
                          setManualEmail({
                            ...manualEmail,
                            headline: e.target.value,
                          })
                        }
                        placeholder="Branded Header Headline"
                        className="rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={4}
                      required
                      value={manualEmail.body}
                      onChange={(e) =>
                        setManualEmail({
                          ...manualEmail,
                          body: e.target.value,
                        })
                      }
                      placeholder="Write your message (supports {{first_name}}, {{business_name}})"
                      className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none leading-relaxed"
                    />
                  </div>
                )}

                {manualResult && (
                  <div
                    className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                      manualResult.ok
                        ? "border-emerald-400/35 bg-emerald-500/12 text-emerald-200"
                        : "border-[#FF4D73]/45 bg-[#C71F42]/20 text-[#FF9AB0]"
                    }`}
                  >
                    {manualResult.message}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] text-white/55">
                    Sending as{" "}
                    <code className="text-[#FF8CA4]">
                      {manualEmail.fromEmail.trim() ||
                        "Auto Rotate (promotion / hello / welcome @katelladigital.com)"}
                    </code>{" "}
                    · Logged automatically in Send Logs
                  </p>
                  <button
                    type="submit"
                    disabled={sendingManual || !manualEmail.toEmail.trim()}
                    className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                  >
                    {sendingManual ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" /> Send Manual Email Now
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
              </>
            )}

            {(outreachSection === "new_queue" || outreachSection === "followups") && (
              <>
                {/* Prospects Table & Live 2-Queue Pipeline (New Outreach vs Auto Follow-up) */}
                <div className="kd-obsidian-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 space-y-3.5 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-base text-white flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#FF4D73]" />
                    {prospectStageFilter === "stage0"
                      ? `New Outreach Queue (${stageCounts.stage0.toLocaleString()})`
                      : prospectStageFilter === "followup_queue"
                        ? `Auto Follow-up List (${stageCounts.inFollowUp.toLocaleString()})`
                        : `Outreach Pipeline (${filteredProspects.length.toLocaleString()})`}
                  </h3>
                  <p className="text-[11px] text-white/55 mt-0.5">
                    {prospectStageFilter === "stage0"
                      ? "Unsent contacts only. Once Email 1 is sent, they automatically leave this list & move to Auto Follow-up (Day 3 → 7 → 15)."
                      : "Contacts enrolled in the 3-step automated follow-up sequence. Stops automatically when marked Replied."}
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="h-3.5 w-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={prospectQuery}
                    onChange={(e) => {
                      setProspectQuery(e.target.value);
                      setProspectPage(1);
                    }}
                    placeholder="Search business, email..."
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/60 pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                  />
                </div>
              </div>

              {/* Primary 2-Queue Switcher: New Outreach (Email 1) vs Auto Follow-up (3 Steps) */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/12 bg-[#060000]/55 p-1.5">
                <button
                  type="button"
                  onClick={() => switchProspectQueue("stage0")}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                    prospectStageFilter === "stage0"
                      ? "bg-gradient-to-r from-[#E81C49] to-[#C71F42] text-white shadow-[0_6px_18px_rgba(232,28,73,0.38)]"
                      : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold leading-tight truncate">
                      New Queue
                    </p>
                    <p
                      className={`text-[10px] leading-tight mt-0.5 truncate ${
                        prospectStageFilter === "stage0"
                          ? "text-white/85"
                          : "text-white/45"
                      }`}
                    >
                      Fresh · Email 1
                    </p>
                  </div>
                  <span
                    className={`self-start sm:self-center shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold ${
                      prospectStageFilter === "stage0"
                        ? "bg-black/25 text-white"
                        : "bg-white/10 text-white/80"
                    }`}
                  >
                    {stageCounts.stage0.toLocaleString()}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => switchProspectQueue("followup_queue")}
                  className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                    prospectStageFilter === "followup_queue" ||
                    prospectStageFilter === "due" ||
                    prospectStageFilter === "stage1" ||
                    prospectStageFilter === "stage2" ||
                    prospectStageFilter === "stage3"
                      ? "bg-gradient-to-r from-[#E81C49] to-[#C71F42] text-white shadow-[0_6px_18px_rgba(232,28,73,0.38)]"
                      : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold leading-tight truncate">
                      Auto Follow-up
                    </p>
                    <p
                      className={`text-[10px] leading-tight mt-0.5 truncate ${
                        prospectStageFilter === "followup_queue" ||
                        prospectStageFilter === "due" ||
                        prospectStageFilter === "stage1" ||
                        prospectStageFilter === "stage2" ||
                        prospectStageFilter === "stage3"
                          ? "text-white/85"
                          : "text-white/45"
                      }`}
                    >
                      3 Auto Steps (D3·7·15)
                    </p>
                  </div>
                  <div className="flex items-center gap-1 self-start sm:self-center shrink-0">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold ${
                        prospectStageFilter === "followup_queue" ||
                        prospectStageFilter === "due" ||
                        prospectStageFilter === "stage1" ||
                        prospectStageFilter === "stage2" ||
                        prospectStageFilter === "stage3"
                          ? "bg-black/25 text-white"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      {stageCounts.inFollowUp.toLocaleString()}
                    </span>
                    {stageCounts.due > 0 && (
                      <span className="rounded-full bg-amber-400/90 px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-black">
                        {stageCounts.due} due
                      </span>
                    )}
                  </div>
                </button>
              </div>

              {/* Auto Follow-up Engine Banner (visible whenever viewing Auto Follow-up / Due / Stages 1-3) */}
              {(prospectStageFilter === "followup_queue" ||
                prospectStageFilter === "due" ||
                prospectStageFilter === "stage1" ||
                prospectStageFilter === "stage2" ||
                prospectStageFilter === "stage3") && (
                <div className="rounded-2xl border border-white/12 bg-gradient-to-r from-[#E81C49]/12 via-white/[0.03] to-emerald-500/10 p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-1 h-2.5 w-2.5 rounded-full shrink-0 ${
                        settings?.autoFollowUpEnabled
                          ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                          : "bg-amber-400"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">
                        3-Step Auto Follow-up Engine:{" "}
                        <span
                          className={
                            settings?.autoFollowUpEnabled
                              ? "text-emerald-300"
                              : "text-amber-300"
                          }
                        >
                          {settings?.autoFollowUpEnabled ? "ACTIVE" : "PAUSED"}
                        </span>
                      </p>
                      <p className="text-[11px] text-white/60 leading-snug mt-0.5">
                        Automatically sends Follow-up #1 (Day 3), #2 (Day 7) &amp;
                        #3 (Day 15) daily from the same sticky sender.
                        {stageCounts.due > 0 && (
                          <strong className="text-amber-300 ml-1">
                            {stageCounts.due} due right now.
                          </strong>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={savingSettings}
                      onClick={() => void handleToggleAutoFollowUp()}
                      className={`h-9 rounded-xl border px-3 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 ${
                        settings?.autoFollowUpEnabled
                          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                          : "border-amber-400/45 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30"
                      }`}
                    >
                      {settings?.autoFollowUpEnabled
                        ? "Auto ON · Pause"
                        : "Turn Auto ON"}
                    </button>
                    {stageCounts.due > 0 && !sendingSelected && (
                      <button
                        type="button"
                        onClick={() => {
                          const nowMs = Date.now();
                          const dueIds = prospects
                            .filter(
                              (p) =>
                                p.status === "active" &&
                                p.stage >= 1 &&
                                p.stage < 4 &&
                                p.nextFollowUpAt &&
                                new Date(p.nextFollowUpAt).getTime() <= nowMs
                            )
                            .map((p) => p.id);
                          void handleSendSelectedStepByStep(
                            dueIds,
                            "due_followups"
                          );
                        }}
                        className="kd-cta-glow h-9 inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5 shrink-0" />
                        Send {stageCounts.due} Due Now
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Secondary Stage Filter Pills (horizontal swipe on mobile) */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {(
                  [
                    {
                      id: "stage0",
                      label: `New Queue (${stageCounts.stage0})`,
                    },
                    {
                      id: "followup_queue",
                      label: `All Auto Follow-ups (${stageCounts.inFollowUp})`,
                    },
                    { id: "due", label: `Due Now (${stageCounts.due})` },
                    {
                      id: "stage1",
                      label: `Waiting Day 3 (${stageCounts.stage1})`,
                    },
                    {
                      id: "stage2",
                      label: `Waiting Day 7 (${stageCounts.stage2})`,
                    },
                    {
                      id: "stage3",
                      label: `Waiting Day 15 (${stageCounts.stage3})`,
                    },
                    {
                      id: "stage4",
                      label: `Completed (${stageCounts.stage4})`,
                    },
                    {
                      id: "replied",
                      label: `Replied (${stageCounts.replied})`,
                    },
                    { id: "all", label: `All (${prospects.length})` },
                  ] as const
                ).map((pill) => {
                  const active = prospectStageFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => switchProspectQueue(pill.id)}
                      className={`shrink-0 whitespace-nowrap h-8 rounded-full border px-3 text-[11px] font-semibold transition-all cursor-pointer ${
                        active
                          ? "border-[#FF6B8A] bg-[#E81C49]/85 text-white shadow-[0_4px_14px_rgba(232,28,73,0.3)]"
                          : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white hover:bg-white/[0.1]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {filteredProspects.length > 0 && (
                <div className="space-y-3">
                  {/* Bulk Selection + Quick 20 / 50 / 100 / 200 Controls */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-3 sm:p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={toggleSelectPage}
                          className={`flex-1 sm:flex-none h-9 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            allEligibleOnPageSelected
                              ? "border-[#FF6B8A] bg-[#E81C49]/25 text-white"
                              : "border-white/15 bg-white/[0.05] hover:bg-white/[0.12] text-white/85"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 shrink-0" />
                          {allEligibleOnPageSelected
                            ? `Unselect Page (${eligibleOnPage.length})`
                            : `Select Page (${eligibleOnPage.length})`}
                        </button>

                        {selectedProspectIds.length > 0 && !sendingSelected && (
                          <button
                            type="button"
                            onClick={() => setSelectedProspectIds([])}
                            className="h-9 shrink-0 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.1] px-3 text-xs font-semibold text-white/70 hover:text-white whitespace-nowrap cursor-pointer"
                          >
                            Clear ({selectedProspectIds.length})
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-white/45 shrink-0">
                          Quick:
                        </span>
                        <div className="grid grid-cols-4 sm:flex items-center gap-1 flex-1 sm:flex-none">
                          {PAGE_SIZE_OPTIONS.map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => selectQuickCount(n)}
                              className="h-8 rounded-lg border border-white/14 bg-white/[0.05] hover:border-[#FF6B8A]/60 hover:bg-[#E81C49]/20 px-2.5 font-mono text-[11px] font-bold text-white/85 hover:text-white transition-colors cursor-pointer"
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {sendingSelected ? (
                        <button
                          type="button"
                          onClick={() => {
                            stopSelectedRef.current = true;
                          }}
                          className="w-full sm:w-auto h-10 sm:h-9 inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full border border-amber-400/50 bg-amber-500/20 px-4 text-xs font-bold text-amber-200 whitespace-nowrap cursor-pointer"
                        >
                          <Pause className="h-3.5 w-3.5 shrink-0" />
                          Stop Sending ({selectedProgress.done}/
                          {selectedProgress.total})
                        </button>
                      ) : (
                        selectedProspectIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() => void handleSendSelectedStepByStep()}
                            className="kd-cta-glow w-full sm:w-auto h-10 sm:h-9 inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full px-4 sm:px-5 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5 shrink-0" />
                            Send {selectedProspectIds.length} Selected Step by
                            Step
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Live Step-by-Step Bulk Sending Progress Bar */}
                  {sendingSelected && selectedProgress.total > 0 && (
                    <div className="rounded-2xl border border-[#FF6B8A]/45 bg-[#C71F42]/18 p-3.5 sm:p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <Loader2 className="h-4 w-4 animate-spin text-[#FF8CA4]" />
                          Sending: {selectedProgress.done} /{" "}
                          {selectedProgress.total}
                        </span>
                        <span className="font-mono text-[11px] text-white/80">
                          Sent: {selectedProgress.sent} · Failed:{" "}
                          {selectedProgress.failed}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FF3363] to-[#C71F42] transition-all duration-300"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                (selectedProgress.done /
                                  selectedProgress.total) *
                                  100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-white/55 font-mono">
                    <span>
                      Showing{" "}
                      <strong className="text-white">
                        {pageStartIdx + 1}–
                        {Math.min(
                          pageStartIdx + prospectsPerPage,
                          filteredProspects.length
                        )}
                      </strong>{" "}
                      of{" "}
                      <strong className="text-white">
                        {filteredProspects.length.toLocaleString()}
                      </strong>{" "}
                      · Pg{" "}
                      <strong className="text-[#FF8CA4]">
                        {safeProspectPage}
                      </strong>
                      /{totalProspectPages} ({prospectsPerPage}/pg)
                    </span>
                    {selectedProspectIds.length > 0 && (
                      <span className="text-[#FF8CA4] font-semibold">
                        {selectedProspectIds.length} selected
                      </span>
                    )}
                  </div>
                </div>
              )}

              {filteredProspects.length === 0 ? (
                <div className="py-12 text-center text-sm text-white/55">
                  No contacts match this stage filter or search query.
                </div>
              ) : (
                <>
                  {/* MOBILE APP CARD VIEW (< 768px) */}
                  <div className="md:hidden space-y-2.5">
                    {paginatedProspects.map((p, idx) => {
                      const rowNumber = pageStartIdx + idx + 1;
                      const st = stageLabel(p);
                      const isSendingThis = sendingProspectId === p.id;
                      const canInstantSend = isProspectEligible(p);
                      const isChecked = selectedIdSet.has(p.id);
                      const mobileSendLabel =
                        p.stage === 0
                          ? "Send Email 1"
                          : p.stage === 1
                            ? "Send Day 3"
                            : p.stage === 2
                              ? "Send Day 7"
                              : "Send Day 15";

                      return (
                        <div
                          key={p.id}
                          className={`rounded-2xl border p-3.5 space-y-3 transition-all ${
                            isChecked
                              ? "border-[#FF6B8A]/70 bg-[#E81C49]/14 shadow-[0_6px_22px_rgba(232,28,73,0.16)]"
                              : "border-white/10 bg-white/[0.03]"
                          }`}
                        >
                          {/* Top Header Row: Custom Checkbox + Business/Email + Status Pill */}
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={isChecked}
                              aria-label={`Select ${p.businessName || p.email}`}
                              disabled={!canInstantSend || sendingSelected}
                              onClick={() => toggleProspectSelection(p.id)}
                              className={`mt-0.5 h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-all cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
                                isChecked
                                  ? "border-[#FF6B8A] bg-[#E81C49] text-white shadow-[0_0_10px_rgba(232,28,73,0.5)]"
                                  : "border-white/25 bg-white/[0.06] hover:border-[#FF6B8A]/60"
                              }`}
                            >
                              {isChecked && (
                                <Check className="h-3 w-3 stroke-[3]" />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <span className="font-mono text-[10px] text-white/40 shrink-0">
                                    #{rowNumber}
                                  </span>
                                  <p className="font-semibold text-[13.5px] leading-snug text-white truncate">
                                    {p.businessName || "Unnamed Business"}
                                  </p>
                                </div>
                                <span
                                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-none whitespace-nowrap ${st.cls}`}
                                >
                                  {st.text}
                                </span>
                              </div>
                              <p className="text-[11.5px] text-white/55 truncate mt-0.5">
                                {p.firstName ? `${p.firstName} · ` : ""}
                                {p.email}
                              </p>
                            </div>
                          </div>

                          {/* Sequence Stage Pills + Next Schedule */}
                          <div className="flex items-center justify-between gap-2 pl-7">
                            <div className="flex items-center gap-1">
                              {(
                                [
                                  { step: 1, tag: "E1" },
                                  { step: 2, tag: "D3" },
                                  { step: 3, tag: "D7" },
                                  { step: 4, tag: "D15" },
                                ] as const
                              ).map((node) => {
                                const done = p.stage >= node.step;
                                const isNext =
                                  p.status === "active" &&
                                  p.stage + 1 === node.step;
                                return (
                                  <span
                                    key={node.step}
                                    className={`inline-flex items-center justify-center h-5 rounded-md px-1.5 font-mono text-[9.5px] font-bold border ${
                                      done
                                        ? "border-emerald-400/40 bg-emerald-500/18 text-emerald-200"
                                        : isNext
                                          ? "border-[#FF6B8A]/55 bg-[#E81C49]/18 text-[#FF9AB0]"
                                          : "border-white/10 bg-white/[0.02] text-white/30"
                                    }`}
                                  >
                                    {node.tag}
                                  </span>
                                );
                              })}
                            </div>

                            {p.nextFollowUpAt && (
                              <span className="inline-flex items-center gap-1 text-[10.5px] text-white/60 whitespace-nowrap">
                                <Clock className="h-3 w-3 text-[#FF4D73] shrink-0" />
                                {formatDateShort(p.nextFollowUpAt)}
                              </span>
                            )}
                          </div>

                          {/* Uniform Single-Line Native App Action Bar (all h-9) */}
                          <div className="flex items-center gap-1.5 pt-2.5 border-t border-white/[0.07]">
                            {canInstantSend ? (
                              <button
                                type="button"
                                disabled={isSendingThis || sendingSelected}
                                onClick={() =>
                                  void handleSendSingleFollowUp(p)
                                }
                                className="flex-1 min-w-0 h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E81C49] to-[#C71F42] hover:from-[#ff2b59] hover:to-[#d9234a] border border-[#FF6B8A]/40 px-3 text-[12px] font-semibold text-white whitespace-nowrap shadow-[0_4px_14px_rgba(232,28,73,0.32)] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
                              >
                                {isSendingThis ? (
                                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                                ) : (
                                  <Send className="h-3.5 w-3.5 shrink-0" />
                                )}
                                <span className="truncate">
                                  {isSendingThis
                                    ? "Sending..."
                                    : mobileSendLabel}
                                </span>
                              </button>
                            ) : (
                              p.status === "active" &&
                              p.stage >= 1 &&
                              p.stage < 4 && (
                                <span className="flex-1 min-w-0 h-9 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 text-[11px] font-semibold text-white/75 whitespace-nowrap">
                                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#FF8CA4]" />
                                  <span className="truncate">
                                    Auto{" "}
                                    {p.stage === 1
                                      ? "Day 3"
                                      : p.stage === 2
                                        ? "Day 7"
                                        : "Day 15"}
                                    {p.nextFollowUpAt
                                      ? ` · ${formatDateShort(p.nextFollowUpAt)}`
                                      : ""}
                                  </span>
                                </span>
                              )
                            )}
                            {p.status !== "replied" && (
                              <button
                                type="button"
                                onClick={() =>
                                  void updateProspect(p.id, {
                                    status: "replied",
                                  })
                                }
                                className="shrink-0 h-9 inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/12 hover:bg-emerald-500/22 px-2.5 text-[11.5px] font-semibold text-emerald-300 whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer"
                              >
                                <Check className="h-3.5 w-3.5 shrink-0" />
                                <span>Replied</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => void openProspectEmailPreview(p)}
                              aria-label="Preview email"
                              className="shrink-0 h-9 w-9 rounded-xl border border-white/14 bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-white/80 active:scale-[0.96] transition-all cursor-pointer"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteProspect(p.id)}
                              aria-label="Delete prospect"
                              className="shrink-0 h-9 w-9 rounded-xl border border-white/10 bg-white/[0.03] hover:border-[#FF4D73]/40 hover:bg-[#C71F42]/20 flex items-center justify-center text-white/55 hover:text-[#FF8CA4] active:scale-[0.96] transition-all cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* DESKTOP TABLE VIEW (>= 768px) */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/12 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                          <th className="py-3 pr-2 w-9">
                            <input
                              type="checkbox"
                              checked={allEligibleOnPageSelected}
                              disabled={
                                eligibleOnPage.length === 0 || sendingSelected
                              }
                              onChange={toggleSelectPage}
                              aria-label="Select all eligible on page"
                              className="h-4 w-4 rounded accent-[#E81C49] cursor-pointer disabled:opacity-30"
                            />
                          </th>
                          <th className="py-3 pr-3 w-12">#</th>
                          <th className="py-3 pr-4">Business &amp; Contact</th>
                          <th className="py-3 pr-4">Business Type &amp; Problem</th>
                          <th className="py-3 pr-4">Follow-up Stage Progress</th>
                          <th className="py-3 pr-4">Last / Next Follow-up</th>
                          <th className="py-3 text-right">Instant Follow-up &amp; Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8 text-xs">
                        {paginatedProspects.map((p, idx) => {
                          const rowNumber = pageStartIdx + idx + 1;
                          const st = stageLabel(p);
                          const isSendingThis = sendingProspectId === p.id;
                          const canInstantSend = isProspectEligible(p);
                          const isChecked = selectedIdSet.has(p.id);
                          const nextStepLabel =
                            p.stage === 0
                              ? "Send Email 1"
                              : p.stage === 1
                                ? "Send FU #1 (D3)"
                                : p.stage === 2
                                  ? "Send FU #2 (D7)"
                                  : "Send FU #3 (D15)";

                          return (
                            <tr
                              key={p.id}
                              className={`transition-colors ${
                                isChecked
                                  ? "bg-[#E81C49]/10"
                                  : "hover:bg-white/[0.03]"
                              }`}
                            >
                              <td className="py-3.5 pr-2 align-top">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  disabled={!canInstantSend || sendingSelected}
                                  onChange={() => toggleProspectSelection(p.id)}
                                  aria-label={`Select ${p.businessName || p.email}`}
                                  className="mt-0.5 h-4 w-4 rounded accent-[#E81C49] cursor-pointer disabled:opacity-30"
                                />
                              </td>
                              <td className="py-3.5 pr-3 align-top font-mono text-[11px] text-white/45 tabular-nums">
                                #{rowNumber}
                              </td>
                              <td className="py-3.5 pr-4 align-top">
                                <p className="font-semibold text-white">
                                  {p.businessName || "Unnamed Business"}
                                </p>
                                <p className="text-white/60">
                                  {p.firstName ? `${p.firstName} · ` : ""}
                                  {p.email}
                                </p>
                                {p.city && (
                                  <p className="text-[11px] text-white/40">
                                    {p.city}
                                  </p>
                                )}
                              </td>
                              <td className="py-3.5 pr-4 align-top max-w-sm">
                                {p.businessType && (
                                  <span className="inline-block rounded-md bg-white/[0.07] border border-white/12 px-2 py-0.5 text-[10px] font-semibold text-[#FF8CA4] mb-1">
                                    {p.businessType}
                                  </span>
                                )}
                                <p className="text-white/75 line-clamp-2 leading-relaxed">
                                  {p.problem || "Local Google, Maps & AI visibility"}
                                </p>
                              </td>
                              <td className="py-3.5 pr-4 align-top">
                                <span
                                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${st.cls}`}
                                >
                                  {st.text}
                                </span>
                                {/* 4-Step Visual Progress Tracker (Manual E1 → Auto D3 / D7 / D15) */}
                                <div className="mt-2 flex items-center gap-1">
                                  {(
                                    [
                                      { step: 1, tag: "E1" },
                                      { step: 2, tag: "D3" },
                                      { step: 3, tag: "D7" },
                                      { step: 4, tag: "D15" },
                                    ] as const
                                  ).map((node) => {
                                    const done = p.stage >= node.step;
                                    const isNext =
                                      p.status === "active" &&
                                      p.stage + 1 === node.step;
                                    return (
                                      <span
                                        key={node.step}
                                        className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold border ${
                                          done
                                            ? "border-emerald-400/45 bg-emerald-500/20 text-emerald-200"
                                            : isNext
                                              ? "border-[#FF6B8A]/60 bg-[#E81C49]/20 text-[#FF9AB0]"
                                              : "border-white/10 bg-white/[0.03] text-white/35"
                                        }`}
                                      >
                                        {node.tag}
                                      </span>
                                    );
                                  })}
                                </div>
                                {p.lastError && (
                                  <p className="text-[10px] text-[#FF8CA4] mt-1 max-w-[200px] truncate">
                                    {p.lastError}
                                  </p>
                                )}
                              </td>
                              <td className="py-3.5 pr-4 align-top text-white/60 whitespace-nowrap space-y-1">
                                {p.lastSentAt && (
                                  <p className="text-[10px] text-white/45">
                                    Last: {formatDateShort(p.lastSentAt)}
                                  </p>
                                )}
                                {p.nextFollowUpAt ? (
                                  <span className="inline-flex items-center gap-1 text-white/80">
                                    <Clock className="h-3 w-3 text-[#FF4D73]" />
                                    Next: {formatDateShort(p.nextFollowUpAt)}
                                  </span>
                                ) : (
                                  <span className="text-white/40">—</span>
                                )}
                              </td>
                              <td className="py-3.5 text-right align-top">
                                <div className="inline-flex items-center gap-1.5 flex-wrap justify-end">
                                  {canInstantSend && (
                                    <button
                                      type="button"
                                      disabled={
                                        isSendingThis || sendingSelected
                                      }
                                      onClick={() =>
                                        void handleSendSingleFollowUp(p)
                                      }
                                      title={`Send ${nextStepLabel} right now`}
                                      className="inline-flex items-center gap-1 rounded-lg border border-[#FF6B8A]/50 bg-[#E81C49]/90 hover:bg-[#ff2b59] px-2.5 py-1 text-[10px] font-bold text-white whitespace-nowrap cursor-pointer disabled:opacity-50 transition-colors"
                                    >
                                      {isSendingThis ? (
                                        <>
                                          <Loader2 className="h-3 w-3 animate-spin" />
                                          Sending...
                                        </>
                                      ) : (
                                        <>
                                          <Send className="h-3 w-3" />
                                          {nextStepLabel}
                                        </>
                                      )}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void openProspectEmailPreview(p)
                                    }
                                    title="Preview personalized email"
                                    className="h-7 w-7 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.15] flex items-center justify-center text-white/75 cursor-pointer"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                  </button>
                                  {p.status !== "replied" && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void updateProspect(p.id, {
                                          status: "replied",
                                        })
                                      }
                                      title="Mark as Replied (stops all automatic follow-ups)"
                                      className="inline-flex items-center gap-1 h-7 rounded-lg border border-emerald-400/35 bg-emerald-500/15 hover:bg-emerald-500/30 px-2 text-[10px] font-bold text-emerald-300 whitespace-nowrap cursor-pointer"
                                    >
                                      <Check className="h-3 w-3" />
                                      Replied
                                    </button>
                                  )}
                                  {p.stage > 0 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void updateProspect(p.id, {
                                          stage: 0,
                                          status: "active",
                                        })
                                      }
                                      title="Reset to Queued"
                                      className="h-7 w-7 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.15] flex items-center justify-center text-white/65 cursor-pointer"
                                    >
                                      <RotateCcw className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => void deleteProspect(p.id)}
                                    title="Delete prospect"
                                    className="h-7 w-7 rounded-lg border border-white/12 bg-white/[0.04] hover:border-[#FF4D73]/50 hover:bg-[#C71F42]/20 flex items-center justify-center text-white/60 hover:text-white cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Bottom Pagination + Per-Page Selector (20 / 50 / 100 / 200) */}
                  <div className="pt-4 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                      <p className="font-mono text-[11px] text-white/55">
                        Showing{" "}
                        <span className="text-white font-semibold">
                          {pageStartIdx + 1}–
                          {Math.min(
                            pageStartIdx + prospectsPerPage,
                            filteredProspects.length
                          )}
                        </span>{" "}
                        of{" "}
                        <span className="text-white font-semibold">
                          {filteredProspects.length.toLocaleString()}
                        </span>{" "}
                        (Page {safeProspectPage} / {totalProspectPages})
                      </p>

                      {/* Per-page selector: 20 / 50 / 100 / 200 */}
                      <div className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.03] p-1">
                        <span className="px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                          Per page:
                        </span>
                        {PAGE_SIZE_OPTIONS.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => {
                              setProspectsPerPage(size);
                              setProspectPage(1);
                            }}
                            className={`rounded-lg px-2 py-1 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                              prospectsPerPage === size
                                ? "bg-[#E81C49] text-white"
                                : "text-white/65 hover:text-white hover:bg-white/[0.08]"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {totalProspectPages > 1 && (
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        <button
                          type="button"
                          disabled={safeProspectPage <= 1}
                          onClick={() =>
                            setProspectPage((prev) => Math.max(1, prev - 1))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35 cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" /> Prev
                        </button>

                        {prospectPageNumbers.map((item, idx) =>
                          item === "ellipsis" ? (
                            <span
                              key={`el-${idx}`}
                              className="px-1.5 text-xs text-white/40 select-none"
                            >
                              …
                            </span>
                          ) : (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setProspectPage(item)}
                              className={`min-w-[32px] h-8 rounded-lg border px-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                                item === safeProspectPage
                                  ? "border-[#FF6B8A] bg-[#E81C49] text-white shadow-[0_4px_14px_rgba(232,28,73,0.45)]"
                                  : "border-white/12 bg-white/[0.04] text-white/75 hover:text-white hover:bg-white/[0.12]"
                              }`}
                            >
                              {item}
                            </button>
                          )
                        )}

                        <button
                          type="button"
                          disabled={safeProspectPage >= totalProspectPages}
                          onClick={() =>
                            setProspectPage((prev) =>
                              Math.min(totalProspectPages, prev + 1)
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35 cursor-pointer"
                        >
                          Next <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        <form
                          onSubmit={handleJumpToPage}
                          className="inline-flex items-center gap-1 ml-1"
                        >
                          <input
                            type="number"
                            min={1}
                            max={totalProspectPages}
                            value={pageJumpInput}
                            onChange={(e) => setPageJumpInput(e.target.value)}
                            placeholder="Page #"
                            className="w-16 rounded-lg border border-white/15 bg-[#060000]/65 px-2 py-1 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-lg border border-white/15 bg-white/[0.08] hover:bg-white/[0.16] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                          >
                            Go
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
              </>
            )}
          </div>
        )}

        {/* ==================== TAB 3B: SEQUENCE TRACKER (SENT, QUEUED & FOLLOW-UP STAGES) ==================== */}
        {activeTab === "sequence" && (() => {
          const SEQ_PER_PAGE = 20;
          const nowMs = new Date().getTime();
          const isDueNow = (p: OutreachProspect) =>
            p.status === "active" &&
            p.stage >= 1 &&
            p.stage < 4 &&
            Boolean(p.nextFollowUpAt) &&
            new Date(p.nextFollowUpAt as string).getTime() <= nowMs;

          const sentAllCount = prospects.filter((p) => p.stage >= 1).length;
          const pendingQueueCount = prospects.filter(
            (p) => p.status === "active" && p.stage === 0
          ).length;
          const dueNowCount = prospects.filter(isDueNow).length;
          const stage1Count = prospects.filter(
            (p) => p.status === "active" && p.stage === 1
          ).length;
          const stage2Count = prospects.filter(
            (p) => p.status === "active" && p.stage === 2
          ).length;
          const stage3Count = prospects.filter(
            (p) => p.status === "active" && p.stage === 3
          ).length;
          const completedCount = prospects.filter(
            (p) => p.status === "completed" || p.stage >= 4
          ).length;
          const repliedCount = prospects.filter(
            (p) => p.status === "replied"
          ).length;

          const q = sequenceQuery.trim().toLowerCase();
          const filteredSeq = prospects
            .filter((p) => {
              if (sequenceFilter === "sent_all") return p.stage >= 1;
              if (sequenceFilter === "pending_queue")
                return p.status === "active" && p.stage === 0;
              if (sequenceFilter === "due_now") return isDueNow(p);
              if (sequenceFilter === "stage1")
                return p.status === "active" && p.stage === 1;
              if (sequenceFilter === "stage2")
                return p.status === "active" && p.stage === 2;
              if (sequenceFilter === "stage3")
                return p.status === "active" && p.stage === 3;
              if (sequenceFilter === "completed")
                return p.status === "completed" || p.stage >= 4;
              if (sequenceFilter === "replied") return p.status === "replied";
              return true;
            })
            .filter((p) => {
              if (!q) return true;
              return (
                p.email.toLowerCase().includes(q) ||
                p.businessName.toLowerCase().includes(q) ||
                p.firstName.toLowerCase().includes(q) ||
                (p.assignedSenderEmail || "").toLowerCase().includes(q) ||
                p.city.toLowerCase().includes(q)
              );
            })
            .sort((a, b) => {
              const aTime = a.lastSentAt
                ? new Date(a.lastSentAt).getTime()
                : new Date(a.createdAt).getTime();
              const bTime = b.lastSentAt
                ? new Date(b.lastSentAt).getTime()
                : new Date(b.createdAt).getTime();
              return bTime - aTime;
            });

          const totalSeqPages = Math.max(
            1,
            Math.ceil(filteredSeq.length / SEQ_PER_PAGE)
          );
          const safeSeqPage = Math.min(Math.max(1, sequencePage), totalSeqPages);
          const seqStartIdx = (safeSeqPage - 1) * SEQ_PER_PAGE;
          const paginatedSeq = filteredSeq.slice(
            seqStartIdx,
            seqStartIdx + SEQ_PER_PAGE
          );

          const summaryCards: Array<{
            id: typeof sequenceFilter;
            label: string;
            count: number;
            sub: string;
            accent?: string;
          }> = [
            {
              id: "sent_all",
              label: "Already Sent (E1+)",
              count: sentAllCount,
              sub: "Received at least 1 email",
              accent: "text-emerald-300",
            },
            {
              id: "pending_queue",
              label: "Pending Queue",
              count: pendingQueueCount,
              sub: "Waiting for Email 1",
              accent: "text-white",
            },
            {
              id: "due_now",
              label: "Due Follow-up Now",
              count: dueNowCount,
              sub: "Ready for next auto-send",
              accent: "text-[#FF4D73]",
            },
            {
              id: "stage1",
              label: "Waiting FU #1",
              count: stage1Count,
              sub: "Got E1 · Day 3 pending",
            },
            {
              id: "stage2",
              label: "Waiting FU #2",
              count: stage2Count,
              sub: "Got FU #1 · Day 7 pending",
            },
            {
              id: "stage3",
              label: "Waiting FU #3",
              count: stage3Count,
              sub: "Got FU #2 · Day 15 pending",
            },
          ];

          const renderStepTimeline = (p: OutreachProspect) => {
            const steps = [
              { num: 1, short: "E1" },
              { num: 2, short: "FU1" },
              { num: 3, short: "FU2" },
              { num: 4, short: "FU3" },
            ];
            return (
              <div className="flex items-center gap-1 flex-wrap">
                {steps.map((s) => {
                  const done = p.stage >= s.num;
                  const isNext =
                    p.status === "active" && p.stage + 1 === s.num;
                  const due = isNext && isDueNow(p);
                  return (
                    <span
                      key={s.num}
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold border ${
                        done
                          ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                          : due
                            ? "border-[#E81C49]/60 bg-[#E81C49]/20 text-[#FF8CA4]"
                            : isNext
                              ? "border-amber-400/35 bg-amber-500/12 text-amber-200"
                              : "border-white/10 bg-white/[0.03] text-white/35"
                      }`}
                    >
                      {done ? "✓" : isNext ? "⏳" : "○"} {s.short}
                    </span>
                  );
                })}
              </div>
            );
          };

          return (
            <div className="space-y-5">
              {/* Clickable 6-Stage Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {summaryCards.map((card) => {
                  const active = sequenceFilter === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setSequenceFilter(card.id);
                        setSequencePage(1);
                      }}
                      className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#E81C49] bg-[#E81C49]/15 shadow-[0_6px_20px_rgba(232,28,73,0.25)]"
                          : "border-white/12 bg-white/[0.03] hover:bg-white/[0.07]"
                      }`}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 truncate">
                        {card.label}
                      </p>
                      <p
                        className={`font-display text-2xl font-extrabold mt-1 ${
                          card.accent || "text-white"
                        }`}
                      >
                        {card.count.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-white/45 mt-0.5 truncate">
                        {card.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Main Sequence Table Card */}
              <div className="kd-obsidian-card rounded-3xl p-4 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                      <ListChecks className="h-4 w-4 text-[#FF4D73]" />
                      Email Sequence &amp; Follow-up Status
                    </h2>
                    <p className="text-[11px] text-white/55 mt-0.5">
                      Track who already received Email 1 / Follow-ups #1–#3, who
                      is due next, and who is still waiting in queue.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-72">
                    <Search className="h-3.5 w-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={sequenceQuery}
                      onChange={(e) => {
                        setSequenceQuery(e.target.value);
                        setSequencePage(1);
                      }}
                      placeholder="Search email, business, sender..."
                      className="w-full rounded-xl border border-white/15 bg-[#060000]/60 pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#E81C49] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Extra Status Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: "sent_all" as const, label: `All Sent (${sentAllCount})` },
                    { id: "pending_queue" as const, label: `Pending Queue (${pendingQueueCount})` },
                    { id: "due_now" as const, label: `Due Now (${dueNowCount})` },
                    { id: "stage1" as const, label: `Stage 1→2 (${stage1Count})` },
                    { id: "stage2" as const, label: `Stage 2→3 (${stage2Count})` },
                    { id: "stage3" as const, label: `Stage 3→4 (${stage3Count})` },
                    { id: "completed" as const, label: `Completed (${completedCount})` },
                    { id: "replied" as const, label: `Replied (${repliedCount})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => {
                        setSequenceFilter(pill.id);
                        setSequencePage(1);
                      }}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                        sequenceFilter === pill.id
                          ? "border-[#FF6B8A] bg-[#E81C49] text-white"
                          : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white hover:bg-white/[0.1]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                {filteredSeq.length === 0 ? (
                  <p className="text-sm text-white/55 py-10 text-center">
                    No contacts in this sequence filter yet.
                  </p>
                ) : (
                  <>
                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-2.5">
                      {paginatedSeq.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5 space-y-2 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-semibold text-white truncate">
                                {p.businessName || p.firstName || p.email}
                              </p>
                              <p className="text-[11px] text-white/55 break-all">
                                {p.email}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                p.status === "replied"
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : p.stage >= 4 || p.status === "completed"
                                    ? "bg-sky-500/20 text-sky-300"
                                    : isDueNow(p)
                                      ? "bg-[#E81C49]/25 text-[#FF8CA4]"
                                      : "bg-white/10 text-white/75"
                              }`}
                            >
                              {p.status === "replied"
                                ? "Replied"
                                : p.stage >= 4 || p.status === "completed"
                                  ? "Completed"
                                  : p.stage === 0
                                    ? "In Queue"
                                    : isDueNow(p)
                                      ? "Due Now"
                                      : `Step ${p.stage}/4`}
                            </span>
                          </div>
                          {renderStepTimeline(p)}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-white/50">
                            <span>
                              {p.assignedSenderEmail
                                ? `From: ${p.assignedSenderEmail}`
                                : "Not sent yet"}
                            </span>
                            <span>
                              {p.lastSentAt
                                ? `Last: ${formatDateShort(p.lastSentAt)}`
                                : `Added: ${formatDateShort(p.createdAt)}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-white/12 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                            <th className="py-2.5 pr-4">Contact</th>
                            <th className="py-2.5 pr-4">4-Step Progress</th>
                            <th className="py-2.5 pr-4">Sender</th>
                            <th className="py-2.5 pr-4">Last Sent</th>
                            <th className="py-2.5">Next Follow-up / Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/8">
                          {paginatedSeq.map((p) => (
                            <tr key={p.id} className="hover:bg-white/[0.03]">
                              <td className="py-3 pr-4">
                                <p className="font-semibold text-white">
                                  {p.businessName || p.firstName || p.email}
                                </p>
                                <p className="text-white/50">{p.email}</p>
                              </td>
                              <td className="py-3 pr-4">
                                {renderStepTimeline(p)}
                              </td>
                              <td className="py-3 pr-4 font-mono text-[11px] text-white/65">
                                {p.assignedSenderEmail || "—"}
                              </td>
                              <td className="py-3 pr-4 text-white/60 whitespace-nowrap">
                                {p.lastSentAt
                                  ? formatDateShort(p.lastSentAt)
                                  : "Not sent"}
                              </td>
                              <td className="py-3 whitespace-nowrap">
                                {p.status === "replied" ? (
                                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                                    Replied (Stopped)
                                  </span>
                                ) : p.status === "unsubscribed" ? (
                                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white/50">
                                    Unsubscribed
                                  </span>
                                ) : p.stage >= 4 || p.status === "completed" ? (
                                  <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-sky-300">
                                    All 4 Sent
                                  </span>
                                ) : p.stage === 0 ? (
                                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white/75">
                                    Waiting Email 1
                                  </span>
                                ) : isDueNow(p) ? (
                                  <span className="rounded-full bg-[#E81C49]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FF8CA4]">
                                    FU #{p.stage} Due Now
                                  </span>
                                ) : (
                                  <span className="font-mono text-[11px] text-amber-200">
                                    FU #{p.stage}:{" "}
                                    {p.nextFollowUpAt
                                      ? formatDateShort(p.nextFollowUpAt)
                                      : "Scheduled"}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* 20/page Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <span className="font-mono text-[11px] text-white/55">
                        Showing {seqStartIdx + 1}–
                        {Math.min(seqStartIdx + SEQ_PER_PAGE, filteredSeq.length)}{" "}
                        of {filteredSeq.length.toLocaleString()} · 20/page · Page{" "}
                        {safeSeqPage} of {totalSeqPages}
                      </span>
                      {totalSeqPages > 1 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setSequencePage((p) => Math.max(1, p - 1))
                            }
                            disabled={safeSeqPage <= 1}
                            className="rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-35"
                          >
                            Prev
                          </button>
                          {Array.from(
                            { length: totalSeqPages },
                            (_, idx) => idx + 1
                          )
                            .filter(
                              (n) =>
                                n === 1 ||
                                n === totalSeqPages ||
                                Math.abs(n - safeSeqPage) <= 1
                            )
                            .map((n, i, arr) => {
                              const prev = arr[i - 1];
                              const showGap = prev !== undefined && n - prev > 1;
                              return (
                                <span
                                  key={n}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  {showGap && (
                                    <span className="px-1 text-xs text-white/40">
                                      …
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setSequencePage(n)}
                                    className={`min-w-[32px] rounded-xl border px-2.5 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                                      n === safeSeqPage
                                        ? "border-[#FF6B8A] bg-[#E81C49] text-white"
                                        : "border-white/15 bg-white/[0.05] text-white/75 hover:bg-white/[0.12] hover:text-white"
                                    }`}
                                  >
                                    {n}
                                  </button>
                                </span>
                              );
                            })}
                          <button
                            type="button"
                            onClick={() =>
                              setSequencePage((p) =>
                                Math.min(totalSeqPages, p + 1)
                              )
                            }
                            disabled={safeSeqPage >= totalSeqPages}
                            className="rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-35"
                          >
                            Next
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })()}

        {/* ==================== TAB 4: ACTIVITY & SEND LOGS ==================== */}
        {activeTab === "logs" && (() => {
          const LOGS_PER_PAGE = 20;
          const totalLogPages = Math.max(1, Math.ceil(logs.length / LOGS_PER_PAGE));
          const safeLogPage = Math.min(Math.max(1, logPage), totalLogPages);
          const logStartIdx = (safeLogPage - 1) * LOGS_PER_PAGE;
          const paginatedLogs = logs.slice(logStartIdx, logStartIdx + LOGS_PER_PAGE);
          return (
          <div className="kd-obsidian-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-lg text-white">
                Outreach Dispatch Logs
              </h2>
              {logs.length > 0 && (
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/65">
                  Showing {logStartIdx + 1}–{Math.min(logStartIdx + LOGS_PER_PAGE, logs.length)} of {logs.length} · 20/page
                </span>
              )}
            </div>
            {logs.length === 0 ? (
              <p className="text-sm text-white/55 py-10 text-center">
                No outreach emails dispatched yet.
              </p>
            ) : (
              <>
                {/* Mobile Card View */}
                <div className="md:hidden space-y-2.5">
                  {paginatedLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-2xl border border-white/12 bg-white/[0.03] p-3.5 space-y-2 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">
                            {log.businessName || log.prospectEmail}
                          </p>
                          <p className="text-[11px] text-white/55 break-all">
                            {log.prospectEmail}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            log.status === "sent"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : log.status === "dry-run"
                                ? "bg-amber-500/20 text-amber-200"
                                : "bg-[#E81C49]/25 text-[#FF8CA4]"
                          }`}
                        >
                          {log.status}
                        </span>
                      </div>
                      <p className="text-white/80 text-xs">{log.subject}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-white/55">
                        <span>
                          {log.step === 1
                            ? "Email 1"
                            : `FU #${log.step - 1}`}{" "}
                          · <strong className="uppercase">{log.provider}</strong>
                          {log.senderEmail ? ` (${log.senderEmail})` : ""}
                        </span>
                        <span>{formatDateShort(log.sentAt)}</span>
                      </div>
                      {log.error && (
                        <p className="text-[10px] text-[#FF8CA4]">{log.error}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/12 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        <th className="py-2.5 pr-4">Time</th>
                        <th className="py-2.5 pr-4">Recipient</th>
                        <th className="py-2.5 pr-4">Step</th>
                        <th className="py-2.5 pr-4">Subject</th>
                        <th className="py-2.5 pr-4">Provider</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/8">
                      {paginatedLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-white/[0.03]">
                          <td className="py-3 pr-4 text-white/55 whitespace-nowrap">
                            {formatDateShort(log.sentAt)}
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-white">
                              {log.businessName || log.prospectEmail}
                            </p>
                            <p className="text-white/50">{log.prospectEmail}</p>
                          </td>
                          <td className="py-3 pr-4 whitespace-nowrap">
                            <span className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] font-bold text-white/80">
                              {log.step === 1
                                ? "Initial"
                                : `Follow-up #${log.step - 1}`}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-white/80 max-w-xs truncate">
                            {log.subject}
                          </td>
                          <td className="py-3 pr-4 font-mono text-[10px] text-white/70">
                            <span className="uppercase font-bold text-white/85">
                              {log.provider}
                            </span>
                            {log.senderEmail && (
                              <p className="text-white/45 lowercase mt-0.5">
                                {log.senderEmail}
                              </p>
                            )}
                          </td>
                          <td className="py-3">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                log.status === "sent"
                                  ? "bg-emerald-500/20 text-emerald-300"
                                  : log.status === "dry-run"
                                    ? "bg-amber-500/20 text-amber-200"
                                    : "bg-[#E81C49]/25 text-[#FF8CA4]"
                              }`}
                            >
                              {log.status}
                            </span>
                            {log.error && (
                              <p className="text-[10px] text-[#FF8CA4] mt-0.5">
                                {log.error}
                              </p>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalLogPages > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <span className="font-mono text-[11px] text-white/55">
                      Page {safeLogPage} of {totalLogPages}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLogPage((p) => Math.max(1, p - 1))}
                        disabled={safeLogPage <= 1}
                        className="rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-35"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLogPage((p) => Math.min(totalLogPages, p + 1))
                        }
                        disabled={safeLogPage >= totalLogPages}
                        className="rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-35"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          );
        })()}

        {/* ==================== TAB 5: API & DOMAIN MAIL SETTINGS ==================== */}
        {activeTab === "settings" && settings && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveSettings}
              className="lg:col-span-7 kd-obsidian-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                  Domain Email &amp; Quota Controls
                </p>
                <h2 className="font-display font-bold text-xl text-white mt-1">
                  Outreach Delivery Settings
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Delivery Mode (Verified Domain APIs)
                  </label>
                  <select
                    value={settings.sendProvider}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        sendProvider: e.target.value as
                          | "auto"
                          | "brevo"
                          | "resend",
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0e0205] px-4 py-2.5 text-sm text-white"
                  >
                    <option value="auto">
                      Auto-Split: Brevo + Resend Combined (Recommended · 400/day)
                    </option>
                    <option value="brevo">Brevo API Only</option>
                    <option value="resend">Resend API Only</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Brevo Daily Limit
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={settings.brevoDailyLimit}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      setSettings({
                        ...settings,
                        brevoDailyLimit: v,
                        dailyLimit: v + settings.resendDailyLimit,
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Resend Daily Limit
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={settings.resendDailyLimit}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      setSettings({
                        ...settings,
                        resendDailyLimit: v,
                        dailyLimit: settings.brevoDailyLimit + v,
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Daily New Email 1 Limit
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={settings.dailyNewLimit ?? 200}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      setSettings({
                        ...settings,
                        dailyNewLimit: v,
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Daily Follow-up Limit
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={settings.dailyFollowUpLimit ?? 150}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value) || 0);
                      setSettings({
                        ...settings,
                        dailyFollowUpLimit: v,
                      });
                    }}
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 mr-1">
                    Quick Split Presets:
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        dailyNewLimit: 200,
                        dailyFollowUpLimit: 150,
                      })
                    }
                    className="rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    200 New + 150 Follow-up (50 Form Reserve)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        dailyNewLimit: 250,
                        dailyFollowUpLimit: 150,
                      })
                    }
                    className="rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    250 New + 150 Follow-up
                  </button>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Sender Display Name
                  </label>
                  <input
                    type="text"
                    value={settings.senderName}
                    onChange={(e) =>
                      setSettings({ ...settings, senderName: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Company Reply-To Email
                  </label>
                  <input
                    type="email"
                    value={settings.replyToEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, replyToEmail: e.target.value })
                    }
                    placeholder="info@katelladigital.com"
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                    Email Marketing Campaign Sender Pool (Rotates Evenly · One Per Line)
                  </label>
                  <textarea
                    rows={3}
                    value={(settings.campaignSenderEmails || []).join("\n")}
                    onChange={(e) => {
                      const list = e.target.value
                        .split(/[\n,]+/)
                        .map((s) => s.trim().toLowerCase())
                        .filter(Boolean);
                      setSettings({
                        ...settings,
                        campaignSenderEmails: list,
                        senderEmail: list[0] || settings.senderEmail,
                      });
                    }}
                    placeholder={"fazz@katelladigital.com\nsabib@katelladigital.com\nconnect@katelladigital.com\nteam@katelladigital.com"}
                    className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-4 py-2.5 font-mono text-xs text-white leading-relaxed"
                  />
                  <p className="text-[11px] text-white/50 mt-1.5">
                    Website Contact Form Thank-You auto-replies &amp; lead alerts always send separately from{" "}
                    <code className="text-[#FF8CA4]">info@katelladigital.com</code>.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoFollowUpEnabled}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      autoFollowUpEnabled: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#E81C49]"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Enable Automated Follow-ups (Day 3, Day 7 &amp; Day 15)
                  </p>
                  <p className="text-xs text-white/55">
                    Email 1 is always sent manually by Admin. When checked, due
                    Follow-ups #1 (Day 3), #2 (Day 7), and #3 (Day 15) send
                    automatically via daily cron and stop immediately once a
                    lead is marked Replied.
                  </p>
                </div>
              </label>

              <button
                type="submit"
                disabled={savingSettings}
                className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white cursor-pointer"
              >
                {savingSettings ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Settings
              </button>
            </form>

            {/* Right API Integration Health Panel */}
            <div className="lg:col-span-5 kd-obsidian-card rounded-3xl p-6 sm:p-8 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                Environment &amp; API Health
              </p>
              <h3 className="font-display font-bold text-lg text-white">
                Connected Services
              </h3>

              <div className="space-y-2.5 text-xs">
                {[
                  {
                    label: "Brevo API (Lists + 300/day Send)",
                    ok: Boolean(integrations?.brevoConfigured),
                    env: "BREVO_API_KEY",
                  },
                  {
                    label: "Resend API (100/day + Lead Alerts)",
                    ok: Boolean(integrations?.resendConfigured),
                    env: "RESEND_API_KEY",
                  },
                  {
                    label:
                      integrations?.storageMode === "mysql"
                        ? "Persistent Database (Hostinger MySQL)"
                        : "Persistent Database (Upstash Redis)",
                    ok:
                      integrations?.storageMode === "mysql" ||
                      integrations?.storageMode === "upstash-redis",
                    env:
                      integrations?.storageMode === "mysql"
                        ? "DATABASE_URL"
                        : "DATABASE_URL or UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN",
                  },
                  {
                    label: "Daily Auto Follow-up Cron",
                    ok: Boolean(integrations?.cronSecretConfigured),
                    env: "CRON_SECRET",
                  },
                  {
                    label: "Custom Admin Password",
                    ok: Boolean(integrations?.customAdminPassword),
                    env: "ADMIN_PASSWORD, ADMIN_SESSION_SECRET",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/12 bg-[#060000]/45 p-3.5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-white">{item.label}</p>
                      <p className="font-mono text-[10px] text-white/45 mt-0.5">
                        {item.env}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        item.ok
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-amber-500/20 text-amber-200"
                      }`}
                    >
                      {item.ok ? "Live" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Mobile Bulk-Send Action Bar (thumb-friendly, above bottom nav) */}
      {activeTab === "outreach" &&
        (selectedProspectIds.length > 0 || sendingSelected) && (
          <div className="md:hidden fixed bottom-[66px] left-3 right-3 z-30">
            <div className="rounded-2xl border border-[#FF6B8A]/45 bg-[#120206]/95 backdrop-blur-2xl p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.65)] flex items-center gap-2">
              {sendingSelected ? (
                <>
                  <div className="min-w-0 flex-1 px-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-white mb-1">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF8CA4] shrink-0" />
                        Sending {selectedProgress.done}/{selectedProgress.total}
                      </span>
                      <span className="font-mono text-[10px] text-white/70 shrink-0">
                        {selectedProgress.sent} ok
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF3363] to-[#C71F42] transition-all duration-300"
                        style={{
                          width: `${
                            selectedProgress.total > 0
                              ? Math.min(
                                  100,
                                  Math.round(
                                    (selectedProgress.done /
                                      selectedProgress.total) *
                                      100
                                  )
                                )
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      stopSelectedRef.current = true;
                    }}
                    className="shrink-0 h-9 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/20 px-3 text-xs font-bold text-amber-200 whitespace-nowrap cursor-pointer"
                  >
                    <Pause className="h-3.5 w-3.5" />
                    Stop
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedProspectIds([])}
                    aria-label="Clear selection"
                    className="shrink-0 h-10 w-10 rounded-xl border border-white/14 bg-white/[0.06] flex items-center justify-center text-white/75 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSendSelectedStepByStep()}
                    className="kd-cta-glow flex-1 h-10 inline-flex items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" />
                    Send {selectedProspectIds.length} Selected Step by Step
                  </button>
                </>
              )}
            </div>
          </div>
        )}

      {/* Mobile App Bottom Navigation Bar (< 1024px) */}
      <nav
        aria-label="Mobile dashboard navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/12 bg-[#080103]/95 backdrop-blur-2xl px-2 py-1.5"
      >
        <div className="grid grid-cols-6 gap-1 max-w-lg mx-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const shortLabel =
              item.id === "leads"
                ? "Leads"
                : item.id === "newsletter"
                  ? "News"
                  : item.id === "outreach"
                    ? "Outreach"
                    : item.id === "sequence"
                      ? "Sequence"
                      : item.id === "logs"
                        ? "Logs"
                        : "Settings";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 px-1 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E81C49]/22 text-[#FF8CA4]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? "text-[#FF4D73]" : ""}`}
                />
                <span className="text-[10px] font-semibold leading-none">
                  {shortLabel}
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="absolute top-1 right-1.5 min-w-[16px] h-4 rounded-full bg-[#E81C49] px-1 text-[9px] font-mono font-bold text-white flex items-center justify-center">
                    {item.badge > 999 ? "999+" : item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bulk CSV Import Modal */}
      {showCsvModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowCsvModal(false)}
        >
          <div
            className="kd-obsidian-card kd-keep-dark w-full max-w-xl rounded-3xl p-6 sm:p-7 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-white">
                Bulk CSV Import Prospects
              </h3>
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-white/65 leading-relaxed">
              Paste CSV rows with columns:{" "}
              <code className="text-[#FF8CA4]">
                email,first_name,business_name,business_type,problem,city
              </code>
            </p>
            <textarea
              rows={8}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder={`email,first_name,business_name,business_type,problem,city\nowner@apexdental.com,Sarah,Apex Dental,Dental Clinic,"slow mobile site and missing Google Maps top 3",Anaheim CA`}
              className="w-full rounded-xl border border-white/15 bg-[#060000]/70 p-3.5 font-mono text-xs text-white placeholder:text-white/30 focus:border-[#E81C49] focus:outline-none"
            />
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowCsvModal(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleImportCsv()}
                className="kd-cta-glow rounded-full px-5 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Import Prospects
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Prospect Email Preview Modal */}
      {modalPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setModalPreview(null)}
        >
          <div
            className="kd-obsidian-card kd-keep-dark w-full max-w-2xl rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8CA4]">
                  {modalPreview.title}
                </p>
                <p className="text-sm font-bold text-white truncate">
                  {modalPreview.subject}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalPreview(null)}
                className="text-white/65 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <iframe
              title="Prospect Email Preview"
              srcDoc={modalPreview.html}
              sandbox=""
              className="w-full h-[520px] border-0 bg-white"
            />
          </div>
        </div>
      )}

      {/* Edit 4-Step Plain-Text Email Copy Modal */}
      {showTemplateEditorModal && activeTemplate && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowTemplateEditorModal(false)}
        >
          <div
            className="kd-obsidian-card kd-keep-dark w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8CA4]">
                  Pure Plain-Text Sequence · Primary Inbox Mode
                </p>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                  Edit 4-Step Outreach Emails
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplateEditorModal(false)}
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { step: 1, title: "Email 1", sub: "Day 0 · Manual" },
                  { step: 2, title: "FU #1", sub: "Day 3 · Auto" },
                  { step: 3, title: "FU #2", sub: "Day 7 · Auto" },
                  { step: 4, title: "FU #3", sub: "Day 15 · Auto" },
                ] as const
              ).map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`rounded-2xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                    activeStep === item.step
                      ? "border-[#FF6B8A] bg-[#E81C49]/25 text-white"
                      : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white"
                  }`}
                >
                  <p className="text-xs font-bold">{item.title}</p>
                  <p className="font-mono text-[10px] opacity-75">{item.sub}</p>
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={activeTemplate.subject}
                  onChange={(e) =>
                    updateTemplateField("subject", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-sm text-white focus:border-[#E81C49] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mb-1.5">
                  Header Headline
                </label>
                <input
                  type="text"
                  value={activeTemplate.headline}
                  onChange={(e) =>
                    updateTemplateField("headline", e.target.value)
                  }
                  placeholder="e.g. A quick growth idea for {{business_name}}"
                  className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-2.5 text-sm text-white focus:border-[#E81C49] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                    Message Body
                  </label>
                  <div className="flex flex-wrap gap-1">
                    {MERGE_TOKENS.slice(0, 4).map((t) => (
                      <button
                        key={t.token}
                        type="button"
                        onClick={() =>
                          updateTemplateField(
                            "body",
                            `${activeTemplate.body}${activeTemplate.body.endsWith(" ") ? "" : " "}${t.token}`
                          )
                        }
                        className="rounded-md border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2 py-0.5 font-mono text-[10px] text-[#FF8CA4] cursor-pointer"
                      >
                        {t.token}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={8}
                  value={activeTemplate.body}
                  onChange={(e) =>
                    updateTemplateField("body", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#060000]/65 px-3.5 py-3 text-sm text-white leading-relaxed focus:border-[#E81C49] focus:outline-none"
                />
                <p className="text-[11px] text-white/45 mt-1.5">
                  Wrapped automatically in the branded Katella Digital crimson
                  header &amp; signature footer (matching Contact Form emails).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowTemplateEditorModal(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={savingTemplates}
                onClick={() => void handleSaveTemplates()}
                className="kd-cta-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
              >
                {savingTemplates ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                Save All 4 Emails
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
