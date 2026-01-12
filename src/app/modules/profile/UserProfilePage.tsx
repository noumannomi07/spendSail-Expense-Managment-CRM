import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { PageLink, PageTitle } from '../../../_metronic/layout/core'

import ExpenseItemPage from '../../pages/expenseItems/ExpenseItemPage'
import { UserProfileHeader } from './UserProfileHeader'

// const profileBreadCrumbs: Array<PageLink> = [
//   {
//     title: 'Profile',
//     path: 'user-profile/expense-items/:id',
//     isSeparator: false,
//     isActive: false,
//   },
//   {
//     title: '',
//     path: '',
//     isSeparator: true,
//     isActive: false,
//   },
// ]

const UserProfilePage = () => (
  <Routes>
    <Route
      element={
        <>
          <UserProfileHeader />
          <Outlet />
        </>
      }
    >

      {/* <Route
        path='familyMembers/:id'
        element={
          <>
            <PageTitle breadcrumbs={profileBreadCrumbs}>Family Members</PageTitle>
            <FamilyAccount className='' />
          </>
        }
      /> */}
       {/* <Route
        path='reportees/:id'
        element={
          <>
            <PageTitle breadcrumbs={profileBreadCrumbs}>Reportees</PageTitle>
            <ReporteesPage className='' />
          </>
        }
      /> */}
     
      {/* <Route
        path='expense-report/:id'
        element={
          <>
            <PageTitle breadcrumbs={profileBreadCrumbs}>Expenses</PageTitle>
            <ExpensePage className='' />
          </>
        }
      /> */}
      <Route
        path='expense-items/:id'
        element={
          <>
            <PageTitle>Expenses</PageTitle>
            <ExpenseItemPage  />
          </>
        }
      />
      <Route index element={<Navigate to='/user-profile/expense-items' />} />
    </Route>
  </Routes>
)

export default UserProfilePage
