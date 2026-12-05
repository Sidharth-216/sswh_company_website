import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/auth/AuthContext'
import { ProtectedRoute } from '@/auth/ProtectedRoute'
import { MainLayout } from '@/components/layout/MainLayout'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { getDashboardRoute } from '@/auth/permissions'

const loadLandingJourney = () => import('@/experience/LandingJourney')

const LandingPage = React.lazy(() => {
  const pageImport = import('@/pages/LandingPage')

  if (window.location.pathname === '/') {
    void loadLandingJourney().catch((error: unknown) => {
      console.error('Unable to preload the landing journey', error)
    })
  }

  return pageImport.then(({ LandingPage }) => ({ default: LandingPage }))
})

const ScadaDashboardPage = React.lazy(() =>
  import('@/pages/scada/ScadaDashboardPage').then(({ ScadaDashboardPage }) => ({
    default: ScadaDashboardPage,
  })),
)
const FacilitiesDashboardPage = React.lazy(() =>
  import('@/pages/facilities/FacilitiesDashboardPage').then(
    ({ FacilitiesDashboardPage }) => ({ default: FacilitiesDashboardPage }),
  ),
)
const TenantDashboardPage = React.lazy(() =>
  import('@/pages/tenant/TenantDashboardPage').then(
    ({ TenantDashboardPage }) => ({ default: TenantDashboardPage }),
  ),
)

const LiveOperationsPage = React.lazy(() =>
  import('@/pages/LiveOperationsPage').then(({ LiveOperationsPage }) => ({
    default: LiveOperationsPage,
  })),
)
const ProcessFlowPage = React.lazy(() =>
  import('@/pages/ProcessFlowPage').then(({ ProcessFlowPage }) => ({
    default: ProcessFlowPage,
  })),
)
const MonitoringPage = React.lazy(() =>
  import('@/pages/MonitoringPage').then(({ MonitoringPage }) => ({
    default: MonitoringPage,
  })),
)
const WaterQualityPage = React.lazy(() =>
  import('@/pages/WaterQualityPage').then(({ WaterQualityPage }) => ({
    default: WaterQualityPage,
  })),
)
const ConsumptionPage = React.lazy(() =>
  import('@/pages/ConsumptionPage').then(({ ConsumptionPage }) => ({
    default: ConsumptionPage,
  })),
)
const CollectionPage = React.lazy(() =>
  import('@/pages/CollectionPage').then(({ CollectionPage }) => ({
    default: CollectionPage,
  })),
)
const WastewaterPage = React.lazy(() =>
  import('@/pages/WastewaterPage').then(({ WastewaterPage }) => ({
    default: WastewaterPage,
  })),
)
const TanksPage = React.lazy(() =>
  import('@/pages/TanksPage').then(({ TanksPage }) => ({
    default: TanksPage,
  })),
)
const DevicesPage = React.lazy(() =>
  import('@/pages/DevicesPage').then(({ DevicesPage }) => ({
    default: DevicesPage,
  })),
)
const LeakDetectionPage = React.lazy(() =>
  import('@/pages/LeakDetectionPage').then(({ LeakDetectionPage }) => ({
    default: LeakDetectionPage,
  })),
)
const DrinkingWaterPage = React.lazy(() =>
  import('@/pages/DrinkingWaterPage').then(({ DrinkingWaterPage }) => ({
    default: DrinkingWaterPage,
  })),
)
const AiInsightsPage = React.lazy(() =>
  import('@/pages/AiInsightsPage').then(({ AiInsightsPage }) => ({
    default: AiInsightsPage,
  })),
)
const AlertsPage = React.lazy(() =>
  import('@/pages/AlertsPage').then(({ AlertsPage }) => ({
    default: AlertsPage,
  })),
)
const ReportsPage = React.lazy(() =>
  import('@/pages/ReportsPage').then(({ ReportsPage }) => ({
    default: ReportsPage,
  })),
)
const RechargePage = React.lazy(() =>
  import('@/pages/RechargePage').then(({ RechargePage }) => ({
    default: RechargePage,
  })),
)
const UsersPage = React.lazy(() =>
  import('@/pages/UsersPage').then(({ UsersPage }) => ({
    default: UsersPage,
  })),
)
const SettingsPage = React.lazy(() =>
  import('@/pages/SettingsPage').then(({ SettingsPage }) => ({
    default: SettingsPage,
  })),
)

const LoginPage = React.lazy(() =>
  import('@/pages/auth/LoginPage').then(({ LoginPage }) => ({
    default: LoginPage,
  })),
)
const RegisterPage = React.lazy(() =>
  import('@/pages/auth/RegisterPage').then(({ RegisterPage }) => ({
    default: RegisterPage,
  })),
)
const ForgotPasswordPage = React.lazy(() =>
  import('@/pages/auth/ForgotPasswordPage').then(({ ForgotPasswordPage }) => ({
    default: ForgotPasswordPage,
  })),
)
const ResetPasswordPage = React.lazy(() =>
  import('@/pages/auth/ResetPasswordPage').then(({ ResetPasswordPage }) => ({
    default: ResetPasswordPage,
  })),
)

const RoleDashboardRedirect: React.FC = () => {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={getDashboardRoute(user.role)} replace />
}

export function App() {
  return (
    <BrowserRouter>
        <AuthProvider>
          <React.Suspense
            fallback={
              <div role="status" className="p-6 text-center">
                Loading page...
              </div>
            }
          >
          <Routes>
          {/* Public Cinematic Landing Experience */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth Group */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Protected Application Workspace */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              {/* Central Dashboard Redirect */}
              <Route path="/dashboard" element={<RoleDashboardRedirect />} />

              {/* Direct Path Aliases */}
              <Route path="/scada" element={<Navigate to="/scada/dashboard" replace />} />
              <Route path="/facilities" element={<Navigate to="/facilities/dashboard" replace />} />
              <Route path="/tenant" element={<Navigate to="/tenant/dashboard" replace />} />

              {/* Strict Role-Restricted Dashboards */}
              <Route
                path="/scada/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['scada_operator', 'SCADA', 'ADMIN']}>
                    <ScadaDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/facilities/dashboard"
                element={
                  <ProtectedRoute
                    allowedRoles={[
                      'facilities_lead',
                      'FACILITIES_LEAD',
                      'BUILDING_MANAGER',
                    ]}
                  >
                    <FacilitiesDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tenant/dashboard"
                element={
                  <ProtectedRoute
                    allowedRoles={[
                      'tenant_observer',
                      'TENANT_OBSERVER',
                      'RESIDENT',
                    ]}
                  >
                    <TenantDashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* Sensitive SCADA Operational Routes (Restricted to SCADA Operator) */}
              <Route
                path="/live-operations"
                element={
                  <ProtectedRoute allowedRoles={['scada_operator', 'SCADA', 'ADMIN']}>
                    <LiveOperationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/process-flow"
                element={
                  <ProtectedRoute allowedRoles={['scada_operator', 'SCADA', 'ADMIN']}>
                    <ProcessFlowPage />
                  </ProtectedRoute>
                }
              />

              {/* Shared Telemetry & Facility Pages */}
              <Route path="/monitoring" element={<MonitoringPage />} />
              <Route path="/water-quality" element={<WaterQualityPage />} />
              <Route path="/consumption" element={<ConsumptionPage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/wastewater" element={<WastewaterPage />} />
              <Route path="/tanks" element={<TanksPage />} />
              <Route
                path="/devices"
                element={
                  <ProtectedRoute
                    allowedRoles={[
                      'scada_operator',
                      'SCADA',
                      'facilities_lead',
                      'FACILITIES_LEAD',
                      'ADMIN',
                      'BUILDING_MANAGER',
                    ]}
                  >
                    <DevicesPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/leak-detection" element={<LeakDetectionPage />} />
              <Route path="/drinking-water" element={<DrinkingWaterPage />} />
              <Route path="/ai-insights" element={<AiInsightsPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/recharge" element={<RechargePage />} />
              <Route
                path="/users"
                element={
                  <ProtectedRoute allowedRoles={['scada_operator', 'SCADA', 'ADMIN']}>
                    <UsersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute
                    allowedRoles={[
                      'scada_operator',
                      'SCADA',
                      'facilities_lead',
                      'FACILITIES_LEAD',
                      'ADMIN',
                      'BUILDING_MANAGER',
                    ]}
                  >
                    <SettingsPage />
                  </ProtectedRoute>
                }
              />

              {/* Aliases & Fallbacks */}
              <Route path="/storage" element={<Navigate to="/tanks" replace />} />
              <Route path="/sensors" element={<Navigate to="/monitoring" replace />} />
              <Route path="/wastewater-reuse" element={<Navigate to="/wastewater" replace />} />
              <Route path="/analytics" element={<Navigate to="/consumption" replace />} />
              <Route path="/predictive-modeling" element={<Navigate to="/ai-insights" replace />} />
              <Route path="/compliance" element={<Navigate to="/reports" replace />} />
              <Route path="/utility-ledger" element={<Navigate to="/recharge" replace />} />
              <Route path="/admin/access-control" element={<Navigate to="/users" replace />} />
              <Route path="/admin/calibration" element={<Navigate to="/settings" replace />} />
              <Route path="/admin/devices" element={<Navigate to="/devices" replace />} />
              <Route path="/admin/settings" element={<Navigate to="/settings" replace />} />
              <Route path="/admin/audit-log" element={<Navigate to="/reports" replace />} />
            </Route>
          </Route>

          {/* Fallbacks */}
          <Route path="/app" element={<RoleDashboardRedirect />} />
          <Route path="*" element={<RoleDashboardRedirect />} />
        </Routes>
        </React.Suspense>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
