import { Outlet, Route, Routes } from 'react-router-dom'
import { PageLink, PageTitle } from '../../../_metronic/layout/core'
import { constraintConfig } from '../../../constraintConfig'
import { selectAuth } from '../../../features/authSlice'
import { useAppSelector } from '../../../hooks'
import FamilyAccount from '../../pages/familyAccount/FamilyAccount'
import { ProfileHeader } from './ProfileHeader'
import { Campaigns } from './components/Campaigns'
import { Connections } from './components/Connections'
import { Documents } from './components/Documents'
import { Overview } from './components/Overview'
import { Projects } from './components/Projects'

const profileBreadCrumbs: Array<PageLink> = [
  {
    title: 'Profile',
    path: '/overview',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const ProfilePage = () => {
  const { roleID } = useAppSelector(selectAuth);

  return (
    <Routes>
      <Route
        element={
          <>
            <ProfileHeader />
            <Outlet />
          </>
        }
      >
        <Route
          path='overview'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Overview</PageTitle>
              <Overview />
            </>
          }
        />
        <Route
          path='projects'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Projects</PageTitle>
              <Projects />
            </>
          }
        />
        <Route
          path='campaigns'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Campaigns</PageTitle>
              <Campaigns />
            </>
          }
        />
        <Route
          path='documents'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Documents</PageTitle>
              <Documents />
            </>
          }
        />
        <Route
          path='connections'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Connections</PageTitle>
              <Connections />
            </>
          }
        />
        <Route
          path='familyMembers/:id'
          element={
            <>
              <PageTitle breadcrumbs={profileBreadCrumbs}>Family Members</PageTitle>
              <FamilyAccount className='' />
            </>
          }
        />
        {/* <Route index element={<Navigate to='/profile/reportees' />} /> */}
        <Route
          index
          element={ (roleID === constraintConfig.roleID.role4) ? (
              // <Navigate to="/profile/reportees" />
              null
            ) : (
             null
            )
          }
        />

      </Route>
    </Routes>
  );
}

export default ProfilePage
