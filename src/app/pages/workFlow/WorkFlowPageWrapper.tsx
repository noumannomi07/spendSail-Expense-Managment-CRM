import { Route, Routes, Outlet, Navigate } from 'react-router-dom'
import WorkFlowPage from './WorkFlowPage'
import { PageLink, PageTitle } from '../../../_metronic/layout/core'
import ApproversPage from './ApproversPage'
import SingleApproverPage from './SingleApproverPage'

const usersBreadcrumbs: Array<PageLink> = [
  {
    title: 'Workflow',
    path: '/workflow/workflow',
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

const WorkFlowPageWrapper = () => {
  return (
    <Routes>
      <Route element={<Outlet />}>
        <Route
          path='workflow'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Workflow</PageTitle>
              <WorkFlowPage />
            </>
          }
        />
        <Route
          path='approvers'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Approvers</PageTitle>
              <ApproversPage />
            </>
          }
        />
        <Route
          path='approver/:expenseId'
          element={
            <>
              <PageTitle breadcrumbs={usersBreadcrumbs}>Approver</PageTitle>
              <SingleApproverPage />
            </>
          }
        />
      </Route>

      <Route index element={<Navigate to='/workflow/workflow' />} />
    </Routes>
  )
}

export default WorkFlowPageWrapper
