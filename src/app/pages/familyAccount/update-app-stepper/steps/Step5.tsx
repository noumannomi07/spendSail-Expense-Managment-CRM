/* eslint-disable jsx-a11y/anchor-is-valid */
import { toAbsoluteUrl } from "../../../../../_metronic/helpers"
import { constraintConfig } from "../../../../../constraintConfig"
import { selectAuth } from "../../../../../features/authSlice"
import { useAppSelector } from "../../../../../hooks"
import { useFamilyMemberRealtionshipLookupQuery, useFamilyMemberStatusLookupQuery } from "../../../../../services/GeneralApi"
type Props = {
  formik: any
}
const Step5 = ({ formik }: Props) => {
  const { roleID } = useAppSelector(selectAuth);

  const { data: familyRelationLookup } = useFamilyMemberRealtionshipLookupQuery('')
  const { data: familyMemberStatusLookup } = useFamilyMemberStatusLookupQuery('')

  const selectedRelationship = familyRelationLookup?.result.find(
    (option: any) => option.id === formik.values.familyRelationship?.id
  );

  const selectedExpenseStatus = familyMemberStatusLookup?.result.find(
    (option: any) => option.id === formik.values.status?.id
  );
  return (
    <>
      <div data-kt-stepper-element='content' className="overflow-auto" style={{ height: "51vh" }}>
        <div className='w-100 text-center'>
          {/* begin::Heading */}
          <h1 className='fw-bold text-dark mb-3'>Review!</h1>
          {/* end::Heading */}
          <div className="row m-0 mt-5">
            <div className="col-md-12">
              <div className="card">
                <div className="card-body d-flex flex-center flex-column p-9">
                  <div className="mb-5">
                    <div className="symbol symbol-75px symbol-circle">
                      <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                      >
                        {formik?.values?.userAccount?.firstName?.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <p className="fs-4 text-gray-800 text-hover-primary fw-bold mb-0">
                    {formik?.values?.userAccount?.firstName} {formik?.values?.userAccount?.MiddleName} {formik?.values?.userAccount?.lastName}
                  </p>
                  <div className="fw-semibold text-gray-400 mb-6">{formik?.values?.userAccount?.email}</div>
                  <div className="d-flex w-100 flex-wrap mb-5">
                    <div className="border border-gray-300 border-dashed rounded w-100 min-w-125px py-3 px-4 mx-3 mb-3">
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Cell Phone:</p>
                        <span className="fw-semibold"> {formik?.values?.userAccount?.cellPhone}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Business Phone:</p>
                        <span className="fw-semibold"> {formik?.values?.userAccount?.businessPhone}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Business Ext:</p>
                        <span className="fw-semibold"> {formik?.values?.userAccount?.businessExt}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Relationship:</p>
                        <select
                          disabled
                          className='border-0 bg-transparent form-control fw-semibold w-50 p-0'
                          {...formik.getFieldProps('familyRelationship.id')}
                        >
                          <option >Select Relationship</option>
                          {familyRelationLookup?.result.map((option: any, index: any) => (
                            <option key={index.id} value={option.id}>{option.value}</option>
                          ))}
                        </select>
                      </div>
                      {roleID === constraintConfig.roleID.role1 &&
                        <div className="d-flex align-items-center">
                          <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Status:</p>
                          <span className="fw-semibold"> {selectedExpenseStatus ? selectedExpenseStatus.value : 'N/A'}</span>
                        </div>
                      }
                    </div>
                  </div>

                </div>
              </div>
            </div>



          </div>
        </div>
      </div>
    </>
  )
}

export { Step5 }

