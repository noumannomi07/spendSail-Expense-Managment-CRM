import { Modal } from 'react-bootstrap'
import { KTSVG } from '../../../_metronic/helpers'

type Props = {
  show: boolean
  handleClose: () => void
  data: any
}
const FamilyMemberDetailModal = ({ show, handleClose, data }: Props) => {
  return (
    <>
      <Modal
        aria-hidden='true'
        dialogClassName='modal-dialog modal-md modal-dialog-centered'
        show={show}
        onHide={handleClose}
      >
        <div className='modal-header py-4'>
          <h2 className='mb-0'>Famliy Member Account Detail</h2>
          <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleClose}>
            <KTSVG className='svg-icon-1' path='/media/icons/duotune/arrows/arr061.svg' />
          </div>
        </div>

        <div className='modal-body py-lg-10 px-lg-10'>
          <div className="row m-0 mt-5">
            <div className="col-md-12">
              <div className="card">
                <div className="card-body d-flex flex-center flex-column p-9">
                  <div className="mb-5">
                    <div className="symbol symbol-75px symbol-circle">
                      <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                      >
                        {data?.userAccount?.firstName.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <p className="fs-4 text-gray-800 text-hover-primary fw-bold mb-0">
                    {data?.userAccount?.firstName} {data?.userAccount?.lastName}
                  </p>
                  <div className="fw-semibold text-gray-400 mb-6"> {data?.userAccount?.email}</div>

                  <div className="d-flex w-100 flex-wrap mb-5">
                    <div className="border border-gray-300 border-dashed rounded w-100 min-w-125px py-3 px-4 mx-3 mb-3">
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Relationship:</p>
                        <span className="fw-semibold"> {data?.familyRelationship?.title}</span>
                      </div>

                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Cell Phone:</p>
                        <span className="fw-semibold"> {data?.userAccount?.cellPhone}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Business Phone:</p>
                        <span className="fw-semibold"> {data?.userAccount?.businessPhone}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Business Ext:</p>
                        <span className="fw-semibold"> {data?.userAccount?.businessExt}</span>
                      </div>
                      <div className="d-flex align-items-center">
                        <p className="fs-6 fw-bold text-gray-700 mb-0 text-start w-50">Status:</p>
                        <span className="badge badge-light-primary fs-7 fw-semibold"> {data?.status?.title}</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='modal-footer py-4'>
          <button className='btn btn-light-primary' onClick={handleClose}>Cancel</button>
        </div>

      </Modal>
    </>
  )
}

export default FamilyMemberDetailModal