/* eslint-disable jsx-a11y/anchor-is-valid */
// import {StepProps} from '../IAppModels'

type Props = {
  formik: any
}
const Step1 = ({ formik }: Props) => {
  return (
    <div className='current overflow-auto' style={{ height: "55vh" }} data-kt-stepper-element='content'>
      <div className='w-100'>
        {/*begin::Form Group */}
        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>First Name</label>
          <input
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a First Name'
            {...formik.getFieldProps('userAccount.firstName')}
          />
        </div>
        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>Middle Name</label>
          <input
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a Middle Name'
            {...formik.getFieldProps('userAccount.middleName')}
          />
        </div>
        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>Last Name</label>
          <input
            type='text'
            className='form-control form-control-lg form-control-solid'
            placeholder='Enter a Last Name'
            {...formik.getFieldProps('userAccount.lastName')}
          />
        </div>
        <div className='fv-row mb-10'>
          <label className='d-flex align-items-center fs-5 fw-semibold mb-2'>
            <span className='required'>Email</span>
            <i
              className='fas fa-exclamation-circle ms-2 fs-7'
              data-bs-toggle='tooltip'
              title='Specify your unique app name'
            ></i>
          </label>
          <input
            type='email'
            className='form-control form-control-lg form-control-solid'
            placeholder='Email'
            {...formik.getFieldProps('userAccount.email')}
            name="userAccount.email"
          />
        </div>

      </div>
    </div>
  )
}

export { Step1 }

