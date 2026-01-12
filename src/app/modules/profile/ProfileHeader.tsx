/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { KTSVG } from '../../../_metronic/helpers'
import CurrencyComp from '../../../components/currencyComponent/CurrencyComp'
import { selectAuth } from '../../../features/authSlice'
import { useAppSelector } from '../../../hooks'
import { useGetSingleUserQuery } from '../../../services/authApi'
import { useGetExpenseAmountForProfileQuery } from '../../../services/DashboardApi'
import { constraintConfig } from '../../../constraintConfig'



const ProfileHeader: React.FC = () => {
  const { userAccountID, roleID } = useAppSelector(selectAuth);
  const { data, refetch } = useGetSingleUserQuery(userAccountID);
  const { data: expenseAmount, refetch: refetchExpenseAmount } = useGetExpenseAmountForProfileQuery({ userAccountId: userAccountID });
  useEffect(() => {
    refetch();
    refetchExpenseAmount();
  }, []);
  const location = useLocation()
  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.currentTarget.src = '/media/avatars/blank.png';
  };
  return (
    <div className='card mb-5 mb-xl-10'>
      <div className='card-body pt-9 pb-0'>
        <div className='d-flex flex-wrap flex-sm-nowrap mb-3'>
          <div className='me-7 mb-4'>
            <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
              <img src={data?.result?.imageUrl ? data?.result?.imageUrl : '/media/avatars/blank.png'} alt='' onError={handleError} />
              <div className='position-absolute translate-middle bottom-0 start-100 mb-6 bg-success rounded-circle border border-4 border-white h-20px w-20px'></div>
            </div>
          </div>

          <div className='flex-grow-1'>
            <div className='d-flex justify-content-between align-items-start flex-wrap mb-2'>
              <div className='d-flex flex-column'>
                <div className='d-flex align-items-center mb-2'>
                  <p className='text-gray-800 text-hover-primary fs-2 fw-bold me-1 mb-0'>
                    {data && data?.result?.firstName} {data && data?.result?.lastName}
                  </p>
                  <span>
                    <KTSVG
                      path='/media/icons/duotune/general/gen026.svg'
                      className='svg-icon-1 svg-icon-primary'
                    />
                  </span>
                </div>

                <div className='d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2'>
                  {roleID !== constraintConfig.roleID.role5 &&
                    <p
                      className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                    >
                      <KTSVG
                        path='/media/icons/duotune/communication/com006.svg'
                        className='svg-icon-4 me-1'
                      />
                      {data && data?.result?.userRole?.roleName}
                    </p>
                  }
                  {/* <a
                    href='#'
                    className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'
                  >
                    <KTSVG
                      path='/media/icons/duotune/general/gen018.svg'
                      className='svg-icon-4 me-1'
                    />
                    SF, Bay Area
                  </a> */}
                  <p className='d-flex align-items-center text-gray-400 text-hover-primary mb-2'
                  >
                    <KTSVG
                      path='/media/icons/duotune/communication/com011.svg'
                      className='svg-icon-4 me-1'
                    />
                    {data && data?.result?.email}
                  </p>
                </div>
              </div>

              {/* <div className='d-flex my-4'>
                <a href='#' className='btn btn-sm btn-light me-2' id='kt_user_follow_button'>
                  <KTSVG
                    path='/media/icons/duotune/arrows/arr012.svg'
                    className='svg-icon-3 d-none'
                  />

                  <span className='indicator-label'>Follow</span>
                  <span className='indicator-progress'>
                    Please wait...
                    <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                  </span>
                </a>
                <a
                  href='#'
                  className='btn btn-sm btn-primary me-3'
                  data-bs-toggle='modal'
                  data-bs-target='#kt_modal_offer_a_deal'
                >
                  Hire Me
                </a>
                <div className='me-0'>
                  <button
                    className='btn btn-sm btn-icon btn-bg-light btn-active-color-primary'
                    data-kt-menu-trigger='click'
                    data-kt-menu-placement='bottom-end'
                    data-kt-menu-flip='top-end'
                  >
                    <i className='bi bi-three-dots fs-3'></i>
                  </button>
                  <Dropdown1 />
                </div>
              </div> */}
            </div>
            {roleID !== constraintConfig.roleID.role1 && roleID !== constraintConfig.roleID.role10 &&
              <div className='d-flex flex-wrap flex-stack'>
                <div className='d-flex flex-column flex-grow-1 pe-8'>
                  <div className='d-flex flex-wrap'>
                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div>
                        <div className='fs-2 fw-bold text-center'>
                          <CurrencyComp amount={expenseAmount?.result?.totalAPApprovedAmount ? expenseAmount?.result?.totalAPApprovedAmount : '0'} />
                        </div>
                      </div>

                      <div className='fw-semibold fs-6 text-gray-400'>Total Ap-Approved </div>
                    </div>
                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div>
                        <div className='fs-2 fw-bold text-center'><CurrencyComp amount={expenseAmount?.result?.totalPendingAmount ? expenseAmount?.result?.totalPendingAmount : '0'} /></div>
                      </div>
                      <div className='fw-semibold fs-6 text-gray-400'>Total Pending for Approval </div>
                    </div>

                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div>
                        <div className='fs-2 fw-bold text-center'>
                          <CurrencyComp amount={expenseAmount?.result?.totalRejectedAmount ? expenseAmount?.result?.totalRejectedAmount : '0'} />
                        </div>
                      </div>
                      <div className='fw-semibold fs-6 text-gray-400'>Total Rejected </div>
                    </div>

                    {/* <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div>
                        <div className='fs-2 fw-bold text-center'><CurrencyComp amount={expenseAmount?.result?.totalClarificationAmount ? expenseAmount?.result?.totalClarificationAmount : '0'} /></div>
                      </div>
                      <div className='fw-semibold fs-6 text-gray-400'>Total Clarification </div>
                    </div> */}
                   
                    <div className='border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3'>
                      <div>
                        <div className='fs-2 fw-bold text-center'><CurrencyComp amount={expenseAmount?.result?.totalDraftedAmount ? expenseAmount?.result?.totalDraftedAmount : '0'} /></div>
                      </div>
                      <div className='fw-semibold fs-6 text-gray-400'>Total Drafted </div>
                    </div>
                  </div>
                </div>

                {/* <div className='d-flex align-items-center w-200px w-sm-300px flex-column mt-3'>
                <div className='d-flex justify-content-between w-100 mt-auto mb-2'>
                  <span className='fw-semibold fs-6 text-gray-400'>Profile Compleation</span>
                  <span className='fw-bold fs-6'>50%</span>
                </div>
                <div className='h-5px mx-3 w-100 bg-light mb-3'>
                  <div
                    className='bg-success rounded h-5px'
                    role='progressbar'
                    style={{ width: '50%' }}
                  ></div>
                </div>
              </div> */}
              </div>}
          </div>
        </div>

        <div className='d-flex overflow-auto h-55px'>

          <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap'>
            {/* <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/overview' && 'active')
                }
                to='/profile/overview'
              >
                Overview
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/projects' && 'active')
                }
                to='/profile/projects'
              >
                Projects
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/campaigns' && 'active')
                }
                to='/profile/campaigns'
              >
                Campaigns
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/documents' && 'active')
                }
                to='/profile/documents'
              >
                Documents
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/connections' && 'active')
                }
                to='/profile/connections'
              >
                Connections
              </Link>
            </li> */}
            {/* <li className='nav-item'>
              <Link
                className={
                  `nav-link text-active-primary me-6 ` +
                  (location.pathname === '/profile/familyMembers' && 'active')
                }
                to='/profile/familyMembers'
              >
                Family Members
              </Link>
            </li> */}


          </ul>
        </div>
      </div>
    </div>
  )
}

export { ProfileHeader }

