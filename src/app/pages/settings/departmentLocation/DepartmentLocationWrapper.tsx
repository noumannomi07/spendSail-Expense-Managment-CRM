import { PageTitle } from '../../../../_metronic/layout/core'
import labelKey from '../../../localization/label.json'
import DepartmentPage from './DepartmentLocationPage'

const DepartmentLocationWrapper = () => {
    return (
        <>
            <PageTitle breadcrumbs={[]}>{labelKey.departmentLocation}</PageTitle>
            <DepartmentPage />
        </>
    )
}

export default DepartmentLocationWrapper