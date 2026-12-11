import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
const MarketingLayout = lazy(() => import("@/app/(marketing)/layout"));
const AuthLayout = lazy(() => import("@/app/(auth)/layout"));
const DeskLayout = lazy(() => import("@/app/(desk)/layout"));
const HomePage = lazy(() => import("@/app/(marketing)/page"));
const FeaturesPage = lazy(() => import("@/app/(marketing)/features/page"));
const ProductsPage = lazy(() => import("@/app/(marketing)/products/page"));
const PlansPage = lazy(() => import("@/app/(marketing)/plans/page"));
const ServicesPage = lazy(() => import("@/app/(marketing)/services/page"));
const EnterprisePage = lazy(() => import("@/app/(marketing)/enterprise/page"));
const FaqPage = lazy(() => import("@/app/(marketing)/faq/page"));
const LoginPage = lazy(() => import("@/app/(auth)/login/page"));
const RegisterPage = lazy(() => import("@/app/(auth)/register/page"));
const DeskHome = lazy(() => import("@/app/(desk)/desk/page"));
const BiltyPage = lazy(() => import("@/app/(desk)/desk/bilty/page"));
const LetterheadPage = lazy(() => import("@/app/(desk)/desk/letterhead/page"));
const TrackingPage = lazy(() => import("@/app/(desk)/desk/tracking/page"));
const SettingsPage = lazy(() => import("@/app/(desk)/desk/settings/page"));
const ModulePage = lazy(() => import("@/components/desk/ModulePage").then((mod) => ({ default: mod.ModulePage })));
const ReportsDashboard = lazy(() => import("@/components/desk/ReportsDashboard").then((mod) => ({ default: mod.ReportsDashboard })));
const SettlementDashboard = lazy(() => import("@/components/desk/SettlementDashboard").then((mod) => ({ default: mod.SettlementDashboard })));
import { moduleConfigs, type ModuleKey } from "@/lib/modules";

function ModuleRoute() {
  const { module = "" } = useParams();
  if (["bilty", "letterhead", "tracking", "settings"].includes(module) || !moduleConfigs[module]) {
    return <Navigate to="/desk" replace />;
  }
  if (module === "reports") return <ReportsDashboard />;
  if (module === "settlements") return <SettlementDashboard />;
  return <ModulePage moduleKey={module as ModuleKey} />;
}

function Loading() {
  return <div className="grid min-h-screen place-items-center text-sm font-semibold text-muted">Opening your desk…</div>;
}

export default function App() {
  return <Suspense fallback={<Loading />}><Routes>
    <Route element={<MarketingLayout><HomePage /></MarketingLayout>} path="/" />
    <Route element={<MarketingLayout><FeaturesPage /></MarketingLayout>} path="/features" />
    <Route element={<MarketingLayout><ProductsPage /></MarketingLayout>} path="/products" />
    <Route element={<MarketingLayout><PlansPage /></MarketingLayout>} path="/plans" />
    <Route element={<MarketingLayout><ServicesPage /></MarketingLayout>} path="/services" />
    <Route element={<MarketingLayout><EnterprisePage /></MarketingLayout>} path="/enterprise" />
    <Route element={<MarketingLayout><FaqPage /></MarketingLayout>} path="/faq" />
    <Route element={<AuthLayout><LoginPage /></AuthLayout>} path="/login" />
    <Route element={<AuthLayout><RegisterPage /></AuthLayout>} path="/register" />
    <Route element={<DeskLayout><DeskHome /></DeskLayout>} path="/desk" />
    <Route element={<DeskLayout><BiltyPage /></DeskLayout>} path="/desk/bilty" />
    <Route element={<DeskLayout><LetterheadPage /></DeskLayout>} path="/desk/letterhead" />
    <Route element={<DeskLayout><TrackingPage /></DeskLayout>} path="/desk/tracking" />
    <Route element={<DeskLayout><SettingsPage /></DeskLayout>} path="/desk/settings" />
    <Route element={<DeskLayout><ModuleRoute /></DeskLayout>} path="/desk/:module" />
    <Route element={<Navigate to="/" replace />} path="*" />
  </Routes></Suspense>;
}
