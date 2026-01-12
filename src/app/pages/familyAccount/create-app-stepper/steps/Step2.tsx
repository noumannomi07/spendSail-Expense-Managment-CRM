/* eslint-disable jsx-a11y/anchor-is-valid */
// import {StepProps} from '../IAppModels'
import ReactInputMask from 'react-input-mask';

type Props = {
  formik: any
}
const Step2 = ({ formik, }: Props) => {
  return (
    <div className='pb-5 overflow-auto' style={{ height: "55vh" }} data-kt-stepper-element='content'>
      <div className='w-100'>
        {/*begin::Form Group */}
        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>Cell Phone</label>
          <ReactInputMask
            mask='(999) 999-9999'
            maskChar=''
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a Cell Phone'
            {...formik.getFieldProps('userAccount.cellPhone')}
          />
        </div>

        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>Business Phone</label>
          <ReactInputMask
            mask='(999) 999-9999'
            maskChar=''
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a Business Phone'
            {...formik.getFieldProps('userAccount.businessPhone')}
          />
        </div>

        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>Business Ext</label>
          <ReactInputMask
            mask='9999'
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a Business Ext'
            {...formik.getFieldProps('userAccount.businessExt')}
          />
        </div>
        {/*end::Form Group */}
      </div>
    </div>
  )
}

export { Step2 }
