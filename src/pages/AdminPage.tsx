import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Home,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {STATIC_CMS_STORAGE_KEY, useAppContext} from '../context/AppContext.tsx';
import {BUILTIN_IMAGE_CATALOG, DEFAULT_CMS_CONFIG} from '../data/bilingualData.ts';
import type {
  AppRoute,
  CustomSection,
  ReferenceItem,
  SiteCmsConfig,
  StudentMember,
} from '../types/research.ts';
import {resolveAssetUrl} from '../utils/routing.ts';
import {STATIC_SURVEY_STORAGE_KEY} from './Chapter3Page.tsx';

interface AdminPageProps {
  onNavigate: (route: AppRoute) => void;
}

type AdminTab = 'identity' | 'chapters' | 'sections' | 'team' | 'references';

const STATIC_ADMIN_AUTH_KEY = 'cb_static_admin_auth_v1';

interface StaticAdminRecord {
  username: string;
  salt: string;
  hash: string;
}

async function sha256Hex(input: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest only if SubtleCrypto is unavailable in non-HTTPS contexts
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function readStaticAdmin(): StaticAdminRecord | null {
  try {
    const raw = localStorage.getItem(STATIC_ADMIN_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StaticAdminRecord;
    return parsed?.username && parsed?.hash ? parsed : null;
  } catch {
    return null;
  }
}

const BUILTIN_BLOCKS_LIST = [
  {id: 'home-methodology', labelEn: 'Home: Objective & Methodology', labelAr: 'الرئيسية: الهدف والمنهجية'},
  {id: 'home-chapters', labelEn: 'Home: Chapters Index', labelAr: 'الرئيسية: فهرس المحاور'},
  {id: 'home-team', labelEn: 'Home: Team Roster Strip', labelAr: 'الرئيسية: شريط فريق البحث'},
  {id: 'ch1-timeline', labelEn: 'Ch 1: Chronological Slider', labelAr: 'م1: المؤشر الزمني التفاعلي'},
  {id: 'ch1-chart', labelEn: 'Ch 1: Transistor Growth Chart', labelAr: 'م1: رسم نمو الترانزستورات'},
  {id: 'ch2-simulator', labelEn: 'Ch 2: Physics Power Explorer', labelAr: 'م2: نموذج الجهد والحرارة التفاعلي'},
  {id: 'ch2-chart', labelEn: "Ch 2: Moore's Law Chart", labelAr: 'م2: رسم قانون مور الفعلي والنظري'},
  {id: 'ch3-iea-chart', labelEn: 'Ch 3: IEA Electricity Chart', labelAr: 'م3: رسم استهلاك مراكز البيانات IEA'},
  {id: 'ch3-survey', labelEn: 'Ch 3: Live Field Survey', labelAr: 'م3: الاستطلاع الميداني الحي'},
  {id: 'ch4-diagram', labelEn: 'Ch 4: 2U Architecture Diagram', labelAr: 'م4: المخطط المعماري للخوادم'},
  {id: 'ch4-charts', labelEn: 'Ch 4: SPECpower Charts', labelAr: 'م4: رسوم SPECpower البيانية'},
  {id: 'ch5-synthesis', labelEn: 'Ch 5: Final Synthesis Box', labelAr: 'م5: الخلاصة البحثية النهائية'},
];

export function AdminPage({onNavigate}: AdminPageProps) {
  const {language, cms, setCms, adminToken, setAdminToken} = useAppContext();
  const isAr = language === 'ar';

  const [isStaticMode, setIsStaticMode] = useState<boolean>(false);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
  const [envControlled, setEnvControlled] = useState<boolean>(false);
  const [checkingStatus, setCheckingStatus] = useState<boolean>(true);
  const [authUser, setAuthUser] = useState<string>('');
  const [authPass, setAuthPass] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('identity');
  const [draft, setDraft] = useState<SiteCmsConfig>(() => structuredClone(cms));
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraft(structuredClone(cms));
  }, [cms]);

  useEffect(() => {
    let active = true;
    async function checkAuthStatus() {
      try {
        setCheckingStatus(true);
        const headers: Record<string, string> = {};
        if (adminToken && !adminToken.startsWith('static:')) {
          headers.Authorization = `Bearer ${adminToken}`;
        }
        const res = await fetch('/api/admin/status', {headers});
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as {
            needsSetup: boolean;
            envControlled: boolean;
            authenticated: boolean;
          };
          if (active) {
            setIsStaticMode(false);
            setNeedsSetup(data.needsSetup);
            setEnvControlled(data.envControlled);
            if (!data.authenticated && adminToken) {
              setAdminToken(null);
            }
          }
          return;
        }
      } catch {
        // Static deployment fallback (e.g. GitHub Pages)
      }

      if (active) {
        setIsStaticMode(true);
        const savedStatic = readStaticAdmin();
        setNeedsSetup(!savedStatic);
        setEnvControlled(false);
      }
    }
    checkAuthStatus().finally(() => {
      if (active) setCheckingStatus(false);
    });
    return () => {
      active = false;
    };
  }, [adminToken, setAdminToken]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const trimmedUser = authUser.trim();

    if (isStaticMode) {
      try {
        setAuthLoading(true);
        if (needsSetup) {
          if (trimmedUser.length < 3 || authPass.length < 4) {
            throw new Error(
              isAr
                ? 'اسم المستخدم (3 أحرف على الأقل) وكلمة المرور (4 أحرف على الأقل) مطلوبان.'
                : 'Username (min 3 chars) and password (min 4 chars) are required.',
            );
          }
          const salt = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
          const hash = await sha256Hex(`${salt}:${authPass}`);
          const record: StaticAdminRecord = {username: trimmedUser, salt, hash};
          localStorage.setItem(STATIC_ADMIN_AUTH_KEY, JSON.stringify(record));
          setAdminToken(`static:${trimmedUser}`);
          setNeedsSetup(false);
          setAuthPass('');
        } else {
          const saved = readStaticAdmin();
          if (!saved) {
            setNeedsSetup(true);
            throw new Error(isAr ? 'يرجى إعداد حساب الإدارة أولًا.' : 'Please set up admin credentials first.');
          }
          const candidateHash = await sha256Hex(`${saved.salt}:${authPass}`);
          if (trimmedUser !== saved.username || candidateHash !== saved.hash) {
            throw new Error(isAr ? 'اسم المستخدم أو كلمة المرور غير صحيحة.' : 'Invalid username or password.');
          }
          setAdminToken(`static:${saved.username}`);
          setAuthPass('');
        }
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Authentication failed');
      } finally {
        setAuthLoading(false);
      }
      return;
    }

    try {
      setAuthLoading(true);
      const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({username: trimmedUser, password: authPass}),
      });
      const payload = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !payload.token) {
        throw new Error(payload.error || 'Authentication failed');
      }
      setAdminToken(payload.token);
      setNeedsSetup(false);
      setAuthPass('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveCms = async () => {
    if (!adminToken) return;
    setStatusMsg(null);
    setErrorMsg(null);

    if (isStaticMode) {
      try {
        setSaving(true);
        const nextCms: SiteCmsConfig = {
          ...draft,
          updatedAt: new Date().toISOString(),
        };
        localStorage.setItem(STATIC_CMS_STORAGE_KEY, JSON.stringify(nextCms));
        setCms(nextCms);
        setStatusMsg(
          isAr
            ? 'تم حفظ التعديلات وتطبيقها فورًا على المتصفح. يمكنك تصدير نسخة JSON عند الحاجة.'
            : 'Changes saved and applied live in this browser. You can also export a JSON backup.',
        );
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Error saving locally');
      } finally {
        setSaving(false);
      }
      return;
    }

    try {
      setSaving(true);
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({cms: draft}),
      });
      const payload = (await res.json()) as {cms?: SiteCmsConfig; error?: string};
      if (!res.ok || !payload.cms) {
        throw new Error(payload.error || 'Failed to save changes');
      }
      setCms(payload.cms);
      setStatusMsg(isAr ? 'تم حفظ جميع التعديلات ونشرها على الموقع فورًا.' : 'All changes saved and published live.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!adminToken) return;
    setStatusMsg(null);
    setErrorMsg(null);

    if (isStaticMode) {
      localStorage.removeItem(STATIC_CMS_STORAGE_KEY);
      const fresh = structuredClone(DEFAULT_CMS_CONFIG);
      setCms(fresh);
      setDraft(fresh);
      setStatusMsg(isAr ? 'تمت استعادة الإعدادات الافتراضية.' : 'Restored default project configuration.');
      return;
    }

    try {
      setSaving(true);
      const res = await fetch('/api/cms/reset', {
        method: 'POST',
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      const payload = (await res.json()) as {cms?: SiteCmsConfig; error?: string};
      if (!res.ok || !payload.cms) throw new Error(payload.error || 'Reset failed');
      setCms(payload.cms);
      setDraft(structuredClone(payload.cms));
      setStatusMsg(isAr ? 'تمت استعادة الإعدادات الافتراضية.' : 'Restored default project configuration.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error resetting');
    } finally {
      setSaving(false);
    }
  };

  const handleClearSurvey = async () => {
    if (!adminToken) return;
    setStatusMsg(null);
    setErrorMsg(null);

    if (isStaticMode) {
      localStorage.setItem(STATIC_SURVEY_STORAGE_KEY, JSON.stringify([]));
      setStatusMsg(isAr ? 'تم تصفير استجابات الاستطلاع الميداني.' : 'Survey responses cleared.');
      return;
    }

    try {
      const res = await fetch('/api/survey', {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (!res.ok) throw new Error('Unable to clear survey');
      setStatusMsg(isAr ? 'تم تصفير استجابات الاستطلاع الميداني.' : 'Survey responses cleared.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Survey reset failed');
    }
  };

  const handleExportCmsJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'cms-content.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const toggleBuiltInBlock = (blockId: string) => {
    setDraft((prev) => {
      const exists = prev.hiddenBuiltInBlocks.includes(blockId);
      return {
        ...prev,
        hiddenBuiltInBlocks: exists
          ? prev.hiddenBuiltInBlocks.filter((b) => b !== blockId)
          : [...prev.hiddenBuiltInBlocks, blockId],
      };
    });
  };

  const addCustomSection = () => {
    const newSec: CustomSection = {
      id: `sec_${Date.now()}`,
      targetPage: 'home',
      title: {en: 'New Research Section', ar: 'قسم بحثي جديد'},
      body: {en: 'Write section analysis here...', ar: 'اكتب التحليل العلمي هنا...'},
      imageUrl: '/images/academic-research-cover.jpg',
      imageCaption: {en: '', ar: ''},
    };
    setDraft((prev) => ({...prev, customSections: [...prev.customSections, newSec]}));
  };

  const addStudent = () => {
    const newStu: StudentMember = {
      id: `stu_${Date.now()}`,
      name: {en: 'New Researcher', ar: 'طالب باحث جديد'},
      role: {en: 'Research Contributor', ar: 'مشارك في البحث'},
      assignedChapterId: 1,
    };
    setDraft((prev) => ({...prev, students: [...prev.students, newStu]}));
  };

  const addReference = () => {
    const newRef: ReferenceItem = {
      id: `ref_${Date.now()}`,
      title: 'New Scientific Reference',
      publisher: 'IEEE / IEA',
      year: '2025',
      url: 'https://www.iea.org/',
      category: 'IEEE',
      supportsAxis: {en: 'Chapter 1', ar: 'المحور الأول'},
      annotation: {en: 'Reference description...', ar: 'وصف المرجع...'},
    };
    setDraft((prev) => ({...prev, references: [...prev.references, newRef]}));
  };

  if (checkingStatus) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-[#52525B] dark:text-[#A1A1AA]">
        {isAr ? 'جارٍ التحقق من حالة لوحة التحكم...' : 'Checking admin status...'}
      </div>
    );
  }

  // Auth Gate (First-Run Claim Setup OR Standard Sign-In)
  if (!adminToken) {
    return (
      <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
        <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2D2D32] dark:bg-[#18181B]">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
            <span className="inline-flex items-center gap-2">
              <Lock className="h-4 w-4" />
              <span>{isAr ? 'بوابة لوحة التحكم' : 'Admin Access Gate'}</span>
            </span>
            <span className="text-[11px] font-mono text-[#78716C] dark:text-[#A8A29E]">
              {isStaticMode ? (isAr ? 'استضافة ثابتة' : 'Static Host') : isAr ? 'خادم مباشر' : 'Live Server'}
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
            {needsSetup
              ? isAr
                ? 'تهيئة حساب الإدارة لأول مرة'
                : 'Claim First-Run Admin Account'
              : isAr
                ? 'تسجيل الدخول إلى لوحة التحكم'
                : 'Sign In to Admin Dashboard'}
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {needsSetup
              ? isAr
                ? isStaticMode
                  ? 'أنشئ اسم المستخدم وكلمة المرور لإدارة هذا المتصفح (يعمل بسلاسة على GitHub Pages).'
                  : 'لم يتم ضبط كلمة مرور مسبقة في الخادم. أنشئ اسم المستخدم وكلمة المرور الآن (يُحفظان مشفرين على الخادم).'
                : isStaticMode
                  ? 'Create your admin username and password for this browser (works seamlessly on GitHub Pages).'
                  : 'No server secret is preconfigured yet. Set your initial admin username and password below.'
              : envControlled
                ? isAr
                  ? 'أدخل اسم المستخدم وكلمة المرور المحددين في إعدادات الخادم.'
                  : 'Enter the admin credentials configured in server environment secrets.'
                : isAr
                  ? 'أدخل اسم المستخدم وكلمة المرور للوصول إلى تعديل النصوص والصور والأقسام.'
                  : 'Enter your admin username and password to edit site content, sections, images, and team data.'}
          </p>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'اسم المستخدم' : 'Username'}
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={authUser}
                onChange={(e) => setAuthUser(e.target.value)}
                placeholder="admin"
                className="mt-1.5 min-h-[44px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#FFFFFF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'كلمة المرور' : 'Password'}
              </label>
              <input
                type="password"
                required
                autoComplete={needsSetup ? 'new-password' : 'current-password'}
                value={authPass}
                onChange={(e) => setAuthPass(e.target.value)}
                placeholder="••••••"
                className="mt-1.5 min-h-[44px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141416] dark:border-[#2D2D32] dark:bg-[#111113] dark:text-[#FFFFFF]"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2 border border-[#78716C] bg-[#FAFAFA] p-3 text-xs text-[#141416] dark:bg-[#111113] dark:text-[#F4F4F5]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#78716C] dark:text-[#A8A29E]" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="min-h-[44px] w-full bg-[#141416] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#2D2D32] disabled:opacity-60 dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF]"
            >
              {authLoading
                ? isAr
                  ? 'جارٍ التحقق...'
                  : 'Verifying...'
                : needsSetup
                  ? isAr
                    ? 'حفظ بيانات الإدارة والدخول'
                    : 'Create Admin & Enter Dashboard'
                  : isAr
                    ? 'دخول'
                    : 'Sign In'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-5 inline-flex min-h-[36px] items-center gap-1.5 text-xs text-[#141416] dark:text-[#FFFFFF] hover:underline"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{isAr ? 'العودة إلى الموقع' : 'Return to Site'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Admin Top Header */}
      <div className="border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#2D2D32] dark:bg-[#18181B]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#141416] dark:text-[#FFFFFF]">
              {isAr ? 'لوحة التحكم الشاملة للمشروع' : 'Full Site Control Panel (CMS)'}
            </h1>
            <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              {isAr
                ? 'تعديل اسم المشروع، النصوص، الصور، إخفاء أو حذف الأقسام، إضافة أقسام جديدة، وإدارة الفريق والمراجع.'
                : 'Edit project identity, texts, images, chapters, custom sections, team roster, and references.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveCms}
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#141416] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#2D2D32] disabled:opacity-60 dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#FFFFFF]"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? (isAr ? 'جارٍ الحفظ...' : 'Saving...') : isAr ? 'حفظ ونشر التعديلات' : 'Save & Publish'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportCmsJson}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-medium text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={handleResetDefaults}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-medium text-[#141416] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#F4F4F5]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isAr ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
            </button>

            <button
              type="button"
              onClick={() => setAdminToken(null)}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-medium text-[#78716C] hover:bg-[#F2F2F3] dark:border-[#2D2D32] dark:bg-[#222226] dark:text-[#A8A29E]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isAr ? 'خروج' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {statusMsg && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2 border border-[#141416] bg-[#FFFFFF] p-3.5 text-xs text-[#141416] dark:border-[#F4F4F5] dark:bg-[#18181B] dark:text-[#F4F4F5]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#141416] dark:text-[#FFFFFF]" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 flex items-center gap-2 border border-[#78716C] bg-[#FFFFFF] p-3.5 text-xs text-[#141416] dark:bg-[#18181B] dark:text-[#F4F4F5]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-[#78716C]" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Responsive Admin Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border border-[#E4E4E7] bg-[#FFFFFF] p-1.5 dark:border-[#2D2D32] dark:bg-[#18181B]">
          {(
            [
              {id: 'identity', en: 'Site Identity & Home', ar: 'الهوية والصفحة الرئيسية'},
              {id: 'chapters', en: 'Chapters & Blocks', ar: 'الفصول وإخفاء الأقسام'},
              {id: 'sections', en: 'Custom Sections (+)', ar: 'إضافة أقسام مخصصة'},
              {id: 'team', en: 'Team Members', ar: 'أعضاء الفريق'},
              {id: 'references', en: 'References & Survey', ar: 'المراجع والاستطلاع'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#141416] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                  : 'text-[#52525B] hover:bg-[#F2F2F3] dark:text-[#A1A1AA] dark:hover:bg-[#222226]'
              }`}
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        {/* Tab 1: Site Identity */}
        {activeTab === 'identity' && (
          <div className="mt-6 space-y-6 border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#2D2D32] dark:bg-[#18181B]">
            <div>
              <label className="block text-xs font-semibold">
                {isAr ? 'اسم الموقع / المشروع' : 'Project Brand Name'}
              </label>
              <input
                type="text"
                value={draft.brandName}
                onChange={(e) => setDraft({...draft, brandName: e.target.value})}
                className="mt-1.5 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Official Title (English)</label>
                <input
                  type="text"
                  value={draft.officialTitle.en}
                  onChange={(e) =>
                    setDraft({...draft, officialTitle: {...draft.officialTitle, en: e.target.value}})
                  }
                  className="mt-1.5 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">العنوان الرسمي (عربي)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={draft.officialTitle.ar}
                  onChange={(e) =>
                    setDraft({...draft, officialTitle: {...draft.officialTitle, ar: e.target.value}})
                  }
                  className="mt-1.5 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Main Research Question (EN)</label>
                <textarea
                  rows={2}
                  value={draft.mainQuestion.en}
                  onChange={(e) =>
                    setDraft({...draft, mainQuestion: {...draft.mainQuestion, en: e.target.value}})
                  }
                  className="mt-1.5 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">السؤال البحثي الرئيسي (عربي)</label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={draft.mainQuestion.ar}
                  onChange={(e) =>
                    setDraft({...draft, mainQuestion: {...draft.mainQuestion, ar: e.target.value}})
                  }
                  className="mt-1.5 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold">Hero Intro (EN)</label>
                <textarea
                  rows={3}
                  value={draft.heroIntro.en}
                  onChange={(e) =>
                    setDraft({...draft, heroIntro: {...draft.heroIntro, en: e.target.value}})
                  }
                  className="mt-1.5 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">مقدمة الصفحة الرئيسية (عربي)</label>
                <textarea
                  rows={3}
                  dir="rtl"
                  value={draft.heroIntro.ar}
                  onChange={(e) =>
                    setDraft({...draft, heroIntro: {...draft.heroIntro, ar: e.target.value}})
                  }
                  className="mt-1.5 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm dark:border-[#2D2D32] dark:bg-[#111113]"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E4E4E7] pt-5 dark:border-[#2D2D32]">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold">
                    {isAr ? 'رابط صورة الصفحة الرئيسية' : 'Hero Image URL'}
                  </label>
                  <input
                    type="text"
                    value={draft.heroImageUrl}
                    onChange={(e) => setDraft({...draft, heroImageUrl: e.target.value})}
                    className="mt-1.5 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-mono dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">
                    {isAr ? 'تعليق الصورة (EN / AR)' : 'Hero Image Caption (EN / AR)'}
                  </label>
                  <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={draft.heroImageCaption.en}
                      onChange={(e) =>
                        setDraft({...draft, heroImageCaption: {...draft.heroImageCaption, en: e.target.value}})
                      }
                      className="min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                    <input
                      type="text"
                      dir="rtl"
                      value={draft.heroImageCaption.ar}
                      onChange={(e) =>
                        setDraft({...draft, heroImageCaption: {...draft.heroImageCaption, ar: e.target.value}})
                      }
                      className="min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr ? 'اختر من مكتبة الصور المحلية:' : 'Choose from Built-In Image Library:'}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                  {BUILTIN_IMAGE_CATALOG.map((img) => {
                    const active = draft.heroImageUrl === img.url;
                    return (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setDraft({...draft, heroImageUrl: img.url})}
                        className={`overflow-hidden border text-start transition-all ${
                          active
                            ? 'border-[#141416] ring-1 ring-[#141416] dark:border-[#FFFFFF] dark:ring-[#FFFFFF]'
                            : 'border-[#E4E4E7] opacity-80 hover:opacity-100 dark:border-[#2D2D32]'
                        }`}
                      >
                        <img
                          src={resolveAssetUrl(img.url)}
                          alt={img.label}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <span className="block truncate px-1.5 py-1 text-[10px] font-medium">
                          {img.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Chapters & Built-in Blocks */}
        {activeTab === 'chapters' && (
          <div className="mt-6 space-y-6">
            <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#2D2D32] dark:bg-[#18181B]">
              <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'إظهار / إخفاء الأقسام المدمجة' : 'Show or Hide Built-In Sections'}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {BUILTIN_BLOCKS_LIST.map((blk) => {
                  const hidden = draft.hiddenBuiltInBlocks.includes(blk.id);
                  return (
                    <label
                      key={blk.id}
                      className="flex min-h-[42px] cursor-pointer items-center justify-between border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    >
                      <span>{isAr ? blk.labelAr : blk.labelEn}</span>
                      <input
                        type="checkbox"
                        checked={!hidden}
                        onChange={() => toggleBuiltInBlock(blk.id)}
                        className="h-4 w-4 accent-[#141416] dark:accent-[#F4F4F5]"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {draft.chapters.map((ch, idx) => (
              <div
                key={ch.id}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 space-y-4 dark:border-[#2D2D32] dark:bg-[#18181B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-3 dark:border-[#2D2D32]">
                  <h3 className="font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]">
                    Chapter 0{ch.id} — {ch.title.en}
                  </h3>
                  <label className="flex cursor-pointer items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={!ch.hidden}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, hidden: !e.target.checked};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="h-4 w-4 accent-[#141416] dark:accent-[#F4F4F5]"
                    />
                    <span>{isAr ? 'ظاهر في الموقع' : 'Visible on Site'}</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold">Title (EN)</label>
                    <input
                      type="text"
                      value={ch.title.en}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, title: {...ch.title, en: e.target.value}};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold">العنوان (AR)</label>
                    <input
                      type="text"
                      dir="rtl"
                      value={ch.title.ar}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, title: {...ch.title, ar: e.target.value}};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold">Intro Body (EN)</label>
                    <textarea
                      rows={3}
                      value={ch.introBody.en}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, introBody: {...ch.introBody, en: e.target.value}};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold">نص المقدمة (AR)</label>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={ch.introBody.ar}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, introBody: {...ch.introBody, ar: e.target.value}};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold">
                      {isAr ? 'الطالب المسؤول عن هذا الفصل' : 'Assigned Student Author'}
                    </label>
                    <select
                      value={ch.assignedStudentId}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, assignedStudentId: e.target.value};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    >
                      {draft.students.map((s) => (
                        <option key={s.id} value={s.id}>
                          {isAr ? s.name.ar : s.name.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold">
                      {isAr ? 'رابط صورة الفصل' : 'Chapter Image URL'}
                    </label>
                    <input
                      type="text"
                      value={ch.imageUrl}
                      onChange={(e) => {
                        const updated = [...draft.chapters];
                        updated[idx] = {...ch, imageUrl: e.target.value};
                        setDraft({...draft, chapters: updated});
                      }}
                      className="mt-1 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-mono dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Custom Sections */}
        {activeTab === 'sections' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {isAr
                  ? 'أضف أقسامًا جديدة بالصور والنصوص إلى الصفحة الرئيسية أو أي فصل.'
                  : 'Add custom prose and image sections to Home or any research chapter.'}
              </p>
              <button
                type="button"
                onClick={addCustomSection}
                className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#141416] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isAr ? 'إضافة قسم جديد' : 'Add Custom Section'}</span>
              </button>
            </div>

            {draft.customSections.length === 0 ? (
              <div className="border border-[#E4E4E7] bg-[#FFFFFF] p-8 text-center text-sm text-[#52525B] dark:border-[#2D2D32] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                {isAr ? 'لا توجد أقسام مخصصة مضافة بعد.' : 'No custom sections added yet.'}
              </div>
            ) : (
              draft.customSections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 sm:p-6 space-y-4 dark:border-[#2D2D32] dark:bg-[#18181B]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <select
                      value={sec.targetPage}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, targetPage: e.target.value as CustomSection['targetPage']};
                        setDraft({...draft, customSections: next});
                      }}
                      className="min-h-[40px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    >
                      <option value="home">Home Page</option>
                      <option value="chapter1">Chapter 1</option>
                      <option value="chapter2">Chapter 2</option>
                      <option value="chapter3">Chapter 3</option>
                      <option value="chapter4">Chapter 4</option>
                      <option value="chapter5">Chapter 5</option>
                    </select>

                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          customSections: draft.customSections.filter((s) => s.id !== sec.id),
                        })
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#78716C] hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{isAr ? 'حذف القسم' : 'Delete Section'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Title (EN)"
                      value={sec.title.en}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, title: {...sec.title, en: e.target.value}};
                        setDraft({...draft, customSections: next});
                      }}
                      className="min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                    <input
                      type="text"
                      dir="rtl"
                      placeholder="العنوان (عربي)"
                      value={sec.title.ar}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, title: {...sec.title, ar: e.target.value}};
                        setDraft({...draft, customSections: next});
                      }}
                      className="min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <textarea
                      rows={3}
                      placeholder="Body (EN)"
                      value={sec.body.en}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, body: {...sec.body, en: e.target.value}};
                        setDraft({...draft, customSections: next});
                      }}
                      className="w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                    <textarea
                      rows={3}
                      dir="rtl"
                      placeholder="النص (عربي)"
                      value={sec.body.ar}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, body: {...sec.body, ar: e.target.value}};
                        setDraft({...draft, customSections: next});
                      }}
                      className="w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold">
                      {isAr ? 'رابط صورة اختيارية (/images/... أو https://...)' : 'Optional Image URL'}
                    </label>
                    <input
                      type="text"
                      value={sec.imageUrl || ''}
                      onChange={(e) => {
                        const next = [...draft.customSections];
                        next[idx] = {...sec, imageUrl: e.target.value};
                        setDraft({...draft, customSections: next});
                      }}
                      placeholder="/images/hero-server-rack.jpg"
                      className="mt-1 min-h-[42px] w-full border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-mono dark:border-[#2D2D32] dark:bg-[#111113]"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 4: Team Members */}
        {activeTab === 'team' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {isAr ? 'تعديل أسماء الطلاب وأدوارهم أو إضافة/حذف أعضاء.' : 'Edit student names, roles, and chapter ownership.'}
              </p>
              <button
                type="button"
                onClick={addStudent}
                className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#141416] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isAr ? 'إضافة طالب' : 'Add Member'}</span>
              </button>
            </div>

            {draft.students.map((stu, idx) => (
              <div
                key={stu.id}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 space-y-3 dark:border-[#2D2D32] dark:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#78716C]">#{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        students: draft.students.filter((s) => s.id !== stu.id),
                      })
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#78716C] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isAr ? 'حذف' : 'Remove'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Name (EN)"
                    value={stu.name.en}
                    onChange={(e) => {
                      const next = [...draft.students];
                      next[idx] = {...stu, name: {...stu.name, en: e.target.value}};
                      setDraft({...draft, students: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    placeholder="الاسم (عربي)"
                    value={stu.name.ar}
                    onChange={(e) => {
                      const next = [...draft.students];
                      next[idx] = {...stu, name: {...stu.name, ar: e.target.value}};
                      setDraft({...draft, students: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                  <select
                    value={stu.assignedChapterId}
                    onChange={(e) => {
                      const next = [...draft.students];
                      next[idx] = {...stu, assignedChapterId: Number(e.target.value)};
                      setDraft({...draft, students: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        Chapter {num}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Role (EN)"
                    value={stu.role.en}
                    onChange={(e) => {
                      const next = [...draft.students];
                      next[idx] = {...stu, role: {...stu.role, en: e.target.value}};
                      setDraft({...draft, students: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    placeholder="الدور (عربي)"
                    value={stu.role.ar}
                    onChange={(e) => {
                      const next = [...draft.students];
                      next[idx] = {...stu, role: {...stu.role, ar: e.target.value}};
                      setDraft({...draft, students: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: References & Survey Reset */}
        {activeTab === 'references' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E4E4E7] bg-[#FFFFFF] p-5 dark:border-[#2D2D32] dark:bg-[#18181B]">
              <div>
                <h2 className="font-display text-base font-bold text-[#141416] dark:text-[#FFFFFF]">
                  {isAr ? 'إدارة بيانات الاستطلاع الميداني' : 'Survey Moderation'}
                </h2>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  {isAr
                    ? 'يمكنك مسح إجابات الاختبار قبل التسليم النهائي.'
                    : 'Clear test survey submissions before presenting live.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClearSurvey}
                className="min-h-[40px] border border-[#78716C] px-3.5 py-2 text-xs font-semibold text-[#78716C] hover:bg-[#F2F2F3] dark:text-[#A8A29E] dark:hover:bg-[#222226]"
              >
                {isAr ? 'تصفير إجابات الاستطلاع' : 'Clear All Survey Responses'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#FFFFFF]">
                {isAr ? 'المراجع العلمية' : 'Scientific References'}
              </h2>
              <button
                type="button"
                onClick={addReference}
                className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#141416] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isAr ? 'إضافة مرجع' : 'Add Reference'}</span>
              </button>
            </div>

            {draft.references.map((ref, idx) => (
              <div
                key={ref.id}
                className="border border-[#E4E4E7] bg-[#FFFFFF] p-5 space-y-3 dark:border-[#2D2D32] dark:bg-[#18181B]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#78716C]">REF #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        references: draft.references.filter((r) => r.id !== ref.id),
                      })
                    }
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#78716C] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isAr ? 'حذف' : 'Delete'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <input
                    type="text"
                    value={ref.title}
                    onChange={(e) => {
                      const next = [...draft.references];
                      next[idx] = {...ref, title: e.target.value};
                      setDraft({...draft, references: next});
                    }}
                    className="md:col-span-2 min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                  <input
                    type="text"
                    value={ref.publisher}
                    onChange={(e) => {
                      const next = [...draft.references];
                      next[idx] = {...ref, publisher: e.target.value};
                      setDraft({...draft, references: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <input
                    type="text"
                    value={ref.url}
                    onChange={(e) => {
                      const next = [...draft.references];
                      next[idx] = {...ref, url: e.target.value};
                      setDraft({...draft, references: next});
                    }}
                    className="md:col-span-2 min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs font-mono dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                  <input
                    type="text"
                    value={ref.year}
                    onChange={(e) => {
                      const next = [...draft.references];
                      next[idx] = {...ref, year: e.target.value};
                      setDraft({...draft, references: next});
                    }}
                    className="min-h-[42px] border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-xs dark:border-[#2D2D32] dark:bg-[#111113]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
