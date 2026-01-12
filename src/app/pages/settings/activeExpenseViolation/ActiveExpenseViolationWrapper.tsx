import { PageTitle } from '../../../../_metronic/layout/core'
import labelKey from '../../../localization/label.json'
import ActiveExpenseViolationPage from './ActiveExpenseViolationPage'
const ActiveExpenseViolationWrapper = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>{labelKey.activeExpenseViolation}</PageTitle>
      <ActiveExpenseViolationPage />
    </>
  )
}

export default ActiveExpenseViolationWrapper