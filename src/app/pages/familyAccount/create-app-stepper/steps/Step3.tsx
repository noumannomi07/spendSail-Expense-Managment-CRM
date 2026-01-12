/* eslint-disable jsx-a11y/anchor-is-valid */
// import {StepProps} from '../IAppModels'

import { constraintConfig } from "../../../../../constraintConfig"
import { selectAuth } from "../../../../../features/authSlice"
import { useAppSelector } from "../../../../../hooks"
import { useFamilyMemberRealtionshipLookupQuery, useFamilyMemberStatusLookupQuery } from "../../../../../services/GeneralApi"

type Props = {
  formik: any
}
const Step3 = ({ formik, }: Props) => {
  const { data: familyRelationLookup } = useFamilyMemberRealtionshipLookupQuery('')
  const { data: familyMemberStatusLookup } = useFamilyMemberStatusLookupQuery('')
  const { roleID } = useAppSelector(selectAuth);

  return (
    <>
      {/*begin::Step 3 */}
      <div className='pb-5 overflow-auto' style={{ height: "55vh" }} data-kt-stepper-element='content'>
        <div className='w-100'>
          {/*begin::Form Group */}
          <div className='fv-row mb-10'>
            <label className='required fs-5 fw-semibold mb-2'>Relationship Type</label>
            <select id=""
              className='form-select form-select-lg form-select-solid'
              {...formik.getFieldProps('familyRelationship.id')}
            >
              <option >Select Relationship</option>
              {familyRelationLookup?.result.map((option: any, index: any) => (
                <option key={index.id} value={option.id}>{option.value}</option>
              ))}
            </select>
          </div>

          {/*begin::Form Group */}
          {(roleID === constraintConfig.roleID.role1 || roleID === constraintConfig.roleID.role2) && (
            <div className='fv-row mb-10'>
              <label className='required fs-5 fw-semibold mb-2'>Status</label>
              <select id=""
                className='form-select form-select-lg form-select-solid'
                {...formik.getFieldProps('status.id')}
              >
                <option >Select Status</option>
                {familyMemberStatusLookup?.result.map((option: any, index: any) => (
                  <option key={index.id} value={option.id}>{option.value}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
      {/*end::Step 3 */}
    </>
  )
}

export { Step3 }
