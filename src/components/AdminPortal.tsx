import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { HOSPITAL_IMAGES } from '../data/hospitalData';
import { auth, googleProvider } from '../firebase';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedSpecialtyLabel } from '../i18n/languageUtils';
import {
  checkIsStaffAdmin,
  deleteAppointmentRequest,
  subscribeToAppointmentRequests,
  updateAppointmentStatus,
} from '../services/appointmentsService';
import {
  type AppointmentRequestRecord,
  type AppointmentStatus,
  type StatusFilter,
  computeRequestStats,
  filterAppointmentRequests,
  formatAdminTimestamp,
} from '../utils/adminUtils';
import { ResilientImage } from './ResilientImage';

interface AdminPortalProps {
  onExit: () => void;
}

const STATUS_BADGE_STYLES: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-100 text-amber-900 border-amber-300/70',
  confirmed: 'bg-primary/12 text-primary border-primary/30',
  completed: 'bg-secondary-container/70 text-on-secondary-container border-secondary/25',
  cancelled: 'bg-surface-container-high text-on-surface-variant border-outline-variant/50',
};

export function AdminPortal({ onExit }: AdminPortalProps) {
  const { language, setLanguage, t } = useLanguage();
  const a = t.admin;
  const d = a.dashboard;

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isStaffAdmin, setIsStaffAdmin] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [requests, setRequests] = useState<AppointmentRequestRecord[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [concernFilter, setConcernFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Track Firebase Auth state and verify staff admin status
  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!active) return;
      setUser(currentUser);
      setAuthReady(true);
      setAuthError(null);
      setDataError(null);

      if (!currentUser) {
        setIsStaffAdmin(false);
        setCheckingAdmin(false);
        setRequests([]);
        return;
      }

      setCheckingAdmin(true);
      try {
        const authorized = await checkIsStaffAdmin(currentUser);
        if (active) {
          setIsStaffAdmin(authorized);
        }
      } catch {
        if (active) {
          setIsStaffAdmin(false);
        }
      } finally {
        if (active) {
          setCheckingAdmin(false);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Subscribe to appointment_requests ONLY after auth & staff admin authorization succeed
  useEffect(() => {
    if (!authReady || checkingAdmin || !user || !isStaffAdmin) {
      return;
    }

    setLoadingRequests(true);
    setDataError(null);

    const unsubscribe = subscribeToAppointmentRequests(
      (records) => {
        setRequests(records);
        setLoadingRequests(false);
      },
      (err) => {
        setLoadingRequests(false);
        const msg = err.message.toLowerCase();
        if (msg.includes('resource-exhausted') || msg.includes('quota')) {
          setDataError(d.quotaError);
        } else {
          setDataError(d.actionError);
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, checkingAdmin, user, isStaffAdmin, d.quotaError, d.actionError]);

  const handleGoogleSignIn = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(a.signIn.popupClosedError);
      } else {
        setAuthError(a.signIn.genericError);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setDataError(null);
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
  };

  const handleStatusChange = async (id: string, nextStatus: AppointmentStatus) => {
    if (busyId) return;
    setBusyId(id);
    setDataError(null);
    try {
      await updateAppointmentStatus(id, nextStatus);
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      setDataError(
        msg.includes('resource-exhausted') || msg.includes('quota') ? d.quotaError : d.actionError
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    if (busyId) return;
    setBusyId(id);
    setDataError(null);
    try {
      await deleteAppointmentRequest(id);
      setConfirmDeleteId(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      setDataError(
        msg.includes('resource-exhausted') || msg.includes('quota') ? d.quotaError : d.actionError
      );
    } finally {
      setBusyId(null);
    }
  };

  const stats = useMemo(() => computeRequestStats(requests), [requests]);
  const filteredRequests = useMemo(
    () =>
      filterAppointmentRequests(requests, {
        statusFilter,
        concernFilter,
        searchQuery,
      }),
    [requests, statusFilter, concernFilter, searchQuery]
  );

  const statusTabs: { id: StatusFilter; label: string; count: number }[] = [
    { id: 'all', label: d.filters.all, count: stats.total },
    { id: 'pending', label: d.filters.pending, count: stats.pending },
    { id: 'confirmed', label: d.filters.confirmed, count: stats.confirmed },
    { id: 'completed', label: d.filters.completed, count: stats.completed },
    { id: 'cancelled', label: d.filters.cancelled, count: stats.cancelled },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Staff Portal Header */}
      <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/70">
        <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ResilientImage
              src={HOSPITAL_IMAGES.logo}
              alt={t.header.brandFull}
              className="h-9 w-auto object-contain shrink-0"
              fallbackIcon="local_hospital"
              variant="logo"
            />
            <div className="min-w-0">
              <span className="font-display text-sm sm:text-base font-bold text-primary block truncate">
                {a.portalTitle}
              </span>
              <span className="text-[11px] text-on-surface-variant hidden sm:block truncate">
                {a.portalSubtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact EN / తెలుగు Switcher */}
            <div
              role="group"
              aria-label={t.header.languageSwitcherAria}
              className="inline-flex items-center rounded-full bg-surface-container p-0.5 border border-outline-variant/40"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`h-7 px-2.5 rounded-full text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  language === 'en'
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('te')}
                aria-pressed={language === 'te'}
                className={`h-7 px-2.5 rounded-full text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  language === 'te'
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                తెలుగు
              </button>
            </div>

            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                aria-label={a.signOut}
                title={a.signOut}
                className="w-9 h-9 sm:w-auto sm:px-3 rounded-full bg-surface-container-low border border-outline-variant/50 text-xs font-bold text-on-surface hover:bg-surface-container transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  logout
                </span>
                <span className="hidden sm:inline">{a.signOut}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExit}
              aria-label={a.backToSite}
              title={a.backToSite}
              className="w-9 h-9 sm:w-auto sm:px-3.5 rounded-full bg-secondary text-on-secondary text-xs font-bold hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden sm:inline">{a.backToSite}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-6 py-6 md:py-10">
        {/* Loading / Auth Check */}
        {!authReady || checkingAdmin ? (
          <div className="max-w-md mx-auto mt-12 p-8 rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col items-center gap-3 text-center">
            <span
              className="material-symbols-outlined text-[32px] text-primary animate-spin"
              aria-hidden="true"
            >
              progress_activity
            </span>
            <p className="text-sm font-semibold text-on-surface-variant">{a.checkingAccess}</p>
          </div>
        ) : !user ? (
          /* Signed-Out State: Staff-Only Google Sign-In */
          <div className="max-w-lg mx-auto mt-6 md:mt-12 p-6 md:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md flex flex-col gap-5">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                  admin_panel_settings
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider font-bold text-primary">
                  {a.signIn.kicker}
                </span>
                <h1 className="font-display text-2xl font-bold text-secondary leading-snug">
                  {a.signIn.heading}
                </h1>
              </div>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              {a.signIn.description}
            </p>

            {authError && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={signingIn}
              onClick={handleGoogleSignIn}
              className="h-12 w-full rounded-full bg-primary text-on-primary font-bold text-sm shadow-md hover:bg-primary/90 transition-all active:scale-[0.99] flex items-center justify-center gap-2.5 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  signingIn ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              >
                {signingIn ? 'progress_activity' : 'login'}
              </span>
              <span>{signingIn ? a.signIn.signingIn : a.signIn.googleBtn}</span>
            </button>

            <div className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
              <span
                className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                info
              </span>
              <span>{a.signIn.patientNotice}</span>
            </div>

            <button
              type="button"
              onClick={onExit}
              className="h-11 w-full rounded-full bg-surface-container text-secondary font-bold text-xs hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              <span>{a.backToSite}</span>
            </button>
          </div>
        ) : !isStaffAdmin ? (
          /* Signed-In Non-Admin State */
          <div className="max-w-lg mx-auto mt-6 md:mt-12 p-6 md:p-8 rounded-3xl bg-surface-container-lowest border border-outline-variant/50 shadow-md flex flex-col gap-5">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                  gpp_maybe
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider font-bold text-error">
                  {a.restricted.kicker}
                </span>
                <h1 className="font-display text-2xl font-bold text-secondary leading-snug">
                  {a.restricted.heading}
                </h1>
              </div>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              {a.restricted.description}
            </p>

            {user.email && (
              <div className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-xs text-on-surface-variant flex items-center justify-between gap-2">
                <span>{a.restricted.signedInAs}</span>
                <span className="font-bold text-on-surface truncate">{user.email}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleSignOut}
                className="flex-1 h-11 rounded-full bg-primary text-on-primary font-bold text-xs hover:bg-primary/90 transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  logout
                </span>
                <span>{a.restricted.switchAccountBtn}</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="h-11 px-5 rounded-full bg-surface-container text-secondary font-bold text-xs hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {a.backToSite}
              </button>
            </div>
          </div>
        ) : (
          /* Authorized Hospital Staff Dashboard */
          <div className="flex flex-col gap-6">
            {/* Heading Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider font-bold text-primary">
                  {d.kicker}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
                  {d.heading}
                </h1>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                {stats.emergencyPending > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-error-container text-on-error-container text-xs font-bold">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      e911_emergency
                    </span>
                    <span className="tabular-nums">
                      {stats.emergencyPending} {d.stats.emergencyBadgeSuffix}
                    </span>
                  </span>
                )}
                {user.email && (
                  <span className="text-xs text-on-surface-variant font-medium bg-surface-container-low px-3 py-1.5 rounded-xl border border-outline-variant/40">
                    {user.email}
                  </span>
                )}
              </div>
            </div>

            {/* Minimal Data Privacy Reminder */}
            <div className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-2.5 text-xs text-on-surface-variant leading-relaxed">
              <span
                className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                shield_lock
              </span>
              <span>{d.privacyBanner}</span>
            </div>

            {/* Stats Tiles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs">
                <span className="text-xs font-semibold text-on-surface-variant block">
                  {d.stats.total}
                </span>
                <span className="font-display text-2xl font-bold text-secondary tabular-nums mt-1 block">
                  {stats.total}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-amber-300/60 shadow-xs">
                <span className="text-xs font-semibold text-amber-900 block">
                  {d.stats.pending}
                </span>
                <span className="font-display text-2xl font-bold text-amber-800 tabular-nums mt-1 block">
                  {stats.pending}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-primary/25 shadow-xs">
                <span className="text-xs font-semibold text-primary block">
                  {d.stats.confirmed}
                </span>
                <span className="font-display text-2xl font-bold text-primary tabular-nums mt-1 block">
                  {stats.confirmed}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs">
                <span className="text-xs font-semibold text-on-surface-variant block">
                  {d.stats.completed}
                </span>
                <span className="font-display text-2xl font-bold text-secondary tabular-nums mt-1 block">
                  {stats.completed}
                </span>
              </div>
            </div>

            {dataError && (
              <div
                role="alert"
                className="p-3.5 rounded-2xl bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-2.5"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{dataError}</span>
              </div>
            )}

            {/* Filter & Search Toolbar */}
            <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center gap-2" role="tablist">
                {statusTabs.map((tab) => {
                  const active = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStatusFilter(tab.id)}
                      className={`h-9 px-3.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active
                          ? 'bg-primary text-on-primary shadow-xs'
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                          active ? 'bg-white/20 text-on-primary' : 'bg-surface-container'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-7 flex items-center px-3 h-11 rounded-xl bg-surface-container-low focus-within:ring-2 focus-within:ring-primary/40">
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-variant mr-2"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={d.filters.searchPlaceholder}
                    className="w-full bg-transparent text-sm outline-none text-on-surface placeholder:text-on-surface-variant/70"
                  />
                </div>

                <div className="md:col-span-5 flex items-center px-3 h-11 rounded-xl bg-surface-container-low focus-within:ring-2 focus-within:ring-primary/40">
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-variant mr-2"
                    aria-hidden="true"
                  >
                    filter_list
                  </span>
                  <select
                    value={concernFilter}
                    onChange={(e) => setConcernFilter(e.target.value)}
                    className="w-full bg-transparent text-sm outline-none text-on-surface"
                  >
                    <option value="">{d.filters.allConcerns}</option>
                    {t.appointment.specialties.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Live Request List */}
            {loadingRequests ? (
              <div className="p-10 rounded-3xl bg-surface-container-lowest border border-surface-container flex flex-col items-center gap-3 text-center">
                <span
                  className="material-symbols-outlined text-[28px] text-primary animate-spin"
                  aria-hidden="true"
                >
                  progress_activity
                </span>
                <p className="text-sm text-on-surface-variant">{d.loadingList}</p>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="p-10 rounded-3xl bg-surface-container-lowest border border-surface-container flex flex-col items-center gap-2 text-center">
                <span
                  className="material-symbols-outlined text-[32px] text-on-surface-variant/60"
                  aria-hidden="true"
                >
                  event_available
                </span>
                <p className="text-sm font-semibold text-on-surface-variant">
                  {requests.length === 0 ? d.emptyTitle : d.emptyFiltered}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredRequests.map((req) => {
                  const isEmergency = req.concern === 'Emergency Consultation';
                  const isBusy = busyId === req.id;
                  const isConfirmingDelete = confirmDeleteId === req.id;

                  return (
                    <article
                      key={req.id}
                      className={`p-4 md:p-5 rounded-2xl bg-surface-container-lowest border shadow-xs flex flex-col gap-4 ${
                        isEmergency && req.status === 'pending'
                          ? 'border-error/45'
                          : 'border-surface-container'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex flex-col gap-1 min-w-0">
                          <div className="flex items-center flex-wrap gap-2">
                            <span className="text-xs font-bold tabular-nums text-primary bg-primary/10 px-2.5 py-0.5 rounded-lg">
                              {req.referenceNumber}
                            </span>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border ${
                                STATUS_BADGE_STYLES[req.status]
                              }`}
                            >
                              {d.statusLabels[req.status]}
                            </span>
                            {isEmergency && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-error-container text-on-error-container flex items-center gap-1">
                                <span
                                  className="material-symbols-outlined text-[13px]"
                                  aria-hidden="true"
                                >
                                  e911_emergency
                                </span>
                                {d.emergencyTag}
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-lg font-bold text-on-surface truncate mt-0.5">
                            {req.patientName}
                          </h2>
                        </div>

                        <a
                          href={`tel:+91${req.phone}`}
                          className="h-10 px-3.5 rounded-xl bg-secondary-container text-on-secondary-container font-bold text-xs hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 self-start shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          <span
                            className="material-symbols-outlined text-[17px]"
                            aria-hidden="true"
                          >
                            call
                          </span>
                          <span>
                            {d.fields.callPatient} +91 {req.phone}
                          </span>
                        </a>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-surface-container-low text-xs">
                        <div>
                          <span className="text-on-surface-variant block">
                            {d.fields.preferredDate}
                          </span>
                          <span className="font-bold text-on-surface tabular-nums mt-0.5 block">
                            {req.preferredDate}
                          </span>
                        </div>
                        <div>
                          <span className="text-on-surface-variant block">
                            {d.fields.concern}
                          </span>
                          <span className="font-bold text-on-surface mt-0.5 block">
                            {getLocalizedSpecialtyLabel(language, req.concern)}
                          </span>
                        </div>
                        <div>
                          <span className="text-on-surface-variant block">
                            {d.fields.submitted}
                          </span>
                          <span className="font-semibold text-on-surface tabular-nums mt-0.5 block">
                            {formatAdminTimestamp(req.createdAtMs)}
                          </span>
                        </div>
                      </div>

                      {/* Workflow Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-surface-container">
                        <div className="flex flex-wrap items-center gap-2">
                          {req.status === 'pending' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusChange(req.id, 'confirmed')}
                              className="h-9 px-3.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <span
                                className="material-symbols-outlined text-[16px]"
                                aria-hidden="true"
                              >
                                check_circle
                              </span>
                              <span>{d.actions.confirm}</span>
                            </button>
                          )}

                          {(req.status === 'pending' || req.status === 'confirmed') && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusChange(req.id, 'completed')}
                              className="h-9 px-3.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:opacity-95 transition-opacity disabled:opacity-60 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                            >
                              <span
                                className="material-symbols-outlined text-[16px]"
                                aria-hidden="true"
                              >
                                task_alt
                              </span>
                              <span>{d.actions.complete}</span>
                            </button>
                          )}

                          {req.status !== 'cancelled' && req.status !== 'completed' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusChange(req.id, 'cancelled')}
                              className="h-9 px-3 rounded-xl bg-surface-container text-on-surface-variant text-xs font-bold hover:bg-surface-container-high hover:text-on-surface transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              {d.actions.cancel}
                            </button>
                          )}

                          {(req.status === 'cancelled' || req.status === 'completed') && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleStatusChange(req.id, 'pending')}
                              className="h-9 px-3 rounded-xl bg-surface-container text-secondary text-xs font-bold hover:bg-surface-container-high transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                            >
                              {d.actions.reopen}
                            </button>
                          )}
                        </div>

                        {/* Inline Two-Step Delete (no window.confirm) */}
                        <div className="flex items-center gap-1.5">
                          {isConfirmingDelete ? (
                            <>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDeleteConfirm(req.id)}
                                className="h-9 px-3 rounded-xl bg-error text-on-error text-xs font-bold hover:opacity-95 transition-opacity disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                              >
                                {d.actions.confirmDelete}
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteId(null)}
                                className="h-9 px-3 rounded-xl bg-surface-container text-on-surface text-xs font-bold hover:bg-surface-container-high transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                              >
                                {d.actions.keep}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(req.id)}
                              className="h-9 px-3 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors disabled:opacity-60 flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                            >
                              <span
                                className="material-symbols-outlined text-[16px]"
                                aria-hidden="true"
                              >
                                delete_outline
                              </span>
                              <span>{d.actions.delete}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
