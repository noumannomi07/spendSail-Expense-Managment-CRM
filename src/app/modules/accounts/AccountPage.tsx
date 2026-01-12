import React, { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, Outlet } from 'react-router-dom'
import { LayoutSplashScreen, PageLink, PageTitle } from '../../../_metronic/layout/core'
import { Overview } from './components/Overview'
import { Settings } from './components/settings/Settings'
import { LoadingComponent } from '../../../components/loadingComponent/LoadingComponent'
// import { AccountHeader } from './AccountHeader'

const AccountHeader = lazy(() =>
  import('./AccountHeader').then(module => ({ default: module.AccountHeader }))
);
const accountBreadCrumbs: Array<PageLink> = [
  {
    title: 'Account',
    path: '/account/overview',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: false,
    isActive: false,
  },
]

const AccountPage: React.FC = () => {
  return (
    <Suspense fallback={
    <div className='bg-white rounded'>
      <h1 className='text-dark'>Loading...</h1>
    </div>}>
      <Routes>
        <Route
          element={
          <>
            <AccountHeader />
            <Outlet />
          </>
          }
        >
          <Route
            path='overview'
            element={
              <>
                <PageTitle breadcrumbs={accountBreadCrumbs}>Overview</PageTitle>
                <Overview />
              </>
            }
          />
          <Route
            path='settings'
            element={
              <>
                <PageTitle breadcrumbs={accountBreadCrumbs}>Settings</PageTitle>
                <Settings />
              </>
            }
          />
          <Route index element={<Navigate to='/account/overview' />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default AccountPage
