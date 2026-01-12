/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { selectAuth } from '../../../../features/authSlice';
import { useAppDispatch, useAppSelector } from '../../../../hooks';
import labelKey from "../../../localization/label.json";

import CurrencyComp from '../../../../components/currencyComponent/CurrencyComp';
import { constraintConfig } from '../../../../constraintConfig';
import { handleSetUser } from '../../../../helpers/SetUserHelper';
import { useGetAllDelegateManagerQuery, useGetSingleUserQuery } from '../../../../services/authApi';
import { useGetWorkflowApproversQuery } from '../../../../services/WorkFlowApi';
import DateComp from '../../../../components/dateComponent/DateComp';

export function Overview() {

  const { userAccountID, webVersion, email, role, userPermission, roleID, userInOrgId, token, microServiceURL, baseURL, expiresAt, locationType, expenseType, reportPermision, timeZone, isHomeAddressPopup, isCreditCardInfoPopup } = useAppSelector(selectAuth);
  const dispatch = useAppDispatch();

  const { data: userDetail, refetch, } = useGetSingleUserQuery(userAccountID);
  const { data: getAllDelegationManager, refetch: getAllDelegationManagerRefetch, } = useGetAllDelegateManagerQuery('');
  // const { data: getPreferences, refetch: getPreferencesRefetch, } = useGetPreferencesQuery({ userAccountId: userAccountID });
  const { data, isLoading, refetch: approversRefetch } = useGetWorkflowApproversQuery('');

  useEffect(() => {
    if (userDetail) {
      // dispatch(
      //   setUser({
      //     token: token ?? "",
      //     expiresAt: expiresAt ?? "",
      //     baseURL: baseURL ?? "",
      //     microServiceURL: microServiceURL ?? "",
      //     webVersion: webVersion ?? "",
      //     firstName: userDetail.result.firstName,
      //     lastName: userDetail.result.lastName,
      //     email: email ?? "",
      //     role: role ?? "",
      //     roleID: roleID ?? 0,
      //     contactPhone: userDetail?.result?.cellPhone,
      //     businessPhone: userDetail?.result?.businessPhone,
      //     businessExt: userDetail?.result?.businessExt,
      //     userAccountID: userAccountID ?? 0,
      //     userInOrgId: userInOrgId ?? 0,
      //     locationType: locationType ?? 0,
      //     expenseType: expenseType ?? 0,
      //     location: userDetail?.result?.location?.id,
      //     locationName: userDetail?.result?.location?.value,
      //     reportPermision: reportPermision ?? false,
      //     timeZone: timeZone ?? "",
      //     isHomeAddressPopup: userDetail?.result?.isHomeAddressPopup ?? false,
      //     isCreditCardInfoPopup: userDetail?.result?.isCreditCardInfoPopup ?? false,
      //     userPermission: userPermission ?? []
      //   })
      // );
      handleSetUser({
        dispatch,
        data,
        overrides: {
          token: token ?? "",
          expiresAt: expiresAt ?? "",
          baseURL: baseURL ?? "",
          microServiceURL: microServiceURL ?? "",
          webVersion: webVersion ?? "",
          firstName: userDetail?.result.firstName,
          lastName: userDetail?.result.lastName,
          email: email ?? "",
          role: role ?? "",
          roleID: roleID ?? 0,
          contactPhone: userDetail?.result?.cellPhone,
          businessPhone: userDetail?.result?.businessPhone,
          businessExt: userDetail?.result?.businessExt,
          userAccountID: userAccountID ?? 0,
          userInOrgId: userInOrgId ?? 0,
          locationType: locationType ?? 0,
          expenseType: expenseType ?? 0,
          location: userDetail?.result?.location?.id,
          locationName: userDetail?.result?.location?.value,
          reportPermision: reportPermision ?? false,
          timeZone: timeZone ?? "",
          isHomeAddressPopup: userDetail?.result?.isHomeAddressPopup ?? false,
          isCreditCardInfoPopup: userDetail?.result?.isCreditCardInfoPopup ?? false,
          userPermission: userPermission ?? []
        }
      });

    }

  }, [userDetail])


  useEffect(() => {
    approversRefetch()
    refetch();
    getAllDelegationManagerRefetch()
  }, []);
  return (
    <>
      <div className='card mb-5 mb-xl-10' id='kt_profile_details_view'>
        <div className='card-header cursor-pointer'>
          <div className='card-title m-0'>
            <h3 className='fw-bold m-0'>Profile Details</h3>
          </div>

          <Link to='/account/settings' className='btn btn-primary align-self-center'>
            Edit Profile
          </Link>
        </div>

        <div className='card-body p-9'>
          {/* <div className='row mb-7'>
            <div className='col-md-3'>
              <img src={userDetail?.result?.imageUrl ? userDetail?.result?.imageUrl : '/media/avatars/blank.png'} className='rounded' width='125px' height="125px" alt="" />
            </div>
          </div> */}
          <div className="row">
            <div className="col-xl-8">
              <div className="row border border-gray-300 border-dashed rounded p-5">
                <div className="col-md-6">
                  <div className='d-flex  mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.fullName}:</label>
                    <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.firstName} {userDetail && userDetail?.result?.middleName} {userDetail && userDetail?.result?.lastName}</span>
                  </div>
                  <div className='d-flex  mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey?.employeeId}:</label>
                    <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.employeeId} </span>
                  </div>
                  <div className='d-flex  mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey?.bcEmployeeId}:</label>
                    <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.bcEmployeeId} </span>
                  </div>
                  {roleID === constraintConfig.roleID.role4 &&
                    <div className='d-flex  mb-4'>
                      <label className='fw-semibold text-muted w-150px'>{labelKey?.approval$Limit}</label>
                      <span className='fw-bold fs-6 text-dark'>
                        {userDetail ? userDetail?.result?.mgrApproveMaxLimit : "_"}
                      </span>
                    </div>
                  }
                  <div className='d-flex  mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.businessPhone}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail ? userDetail?.result?.businessPhone : 'N/A'}</span>
                  </div>
                  <div className='d-flex  mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.businessExt}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail ? userDetail?.result?.businessExt : 'N/A'}</span>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.organization}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail ? userDetail?.result?.userOrg?.userInOrgName : 'N/A'}</span>
                  </div>
                  {roleID === constraintConfig.roleID.role4 && roleID === constraintConfig.roleID.role5 &&
                    <div className='d-flex mb-4'>
                      <label className='fw-semibold text-muted w-150px'>{labelKey.manager}</label>
                      <span className='fw-bold fs-6 text-dark'>
                        {userDetail && userDetail?.result?.managerName}
                      </span>
                    </div>
                  }
                  {roleID === constraintConfig.roleID.role4 &&
                    <>
                      <div className='d-flex mb-4'>
                        <label className='fw-semibold text-muted w-150px'>{labelKey.delegateManager}:</label>
                        <span className='fw-bold fs-6 text-dark'>
                          {userDetail && userDetail?.result?.delegateManager?.value}
                        </span>
                      </div>
                      <div className='d-flex mb-4'>
                        <label className='fw-semibold text-muted w-150px'>{labelKey.delegateStartDate}:</label>
                        <span className='fw-bold fs-6 text-dark'>
                          <DateComp formattedDate={userDetail && userDetail?.result?.delegateStartDate} />
                        </span>
                      </div>
                      <div className='d-flex mb-4'>
                        <label className='fw-semibold text-muted w-150px'>{labelKey.delegateEndDate}:</label>
                        <span className='fw-bold fs-6 text-dark'>
                          <DateComp formattedDate={userDetail && userDetail?.result?.delegateEndDate} />
                        </span>
                      </div>
                    </>
                  }
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.department}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.department?.title ? userDetail?.result?.department?.title : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.designation}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.designation?.title ? userDetail?.result?.designation?.title : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.division}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.division?.title ? userDetail?.result?.division?.title : 'N/A'}</span>
                  </div>

                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>
                      {labelKey.officeLocation}:
                    </label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.location?.value ? userDetail?.result?.location?.value : 'N/A'}</span>
                  </div>
                </div>
                <div className="col-12">
                  <hr />
                </div>
                <div className="col-md-6">
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.findAddress}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.findAddress ? userDetail?.result?.findAddress : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.addressLine1}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.addressLine1 ? userDetail?.result?.addressLine1 : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.addressLine2}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.addressLine2 ? userDetail?.result?.addressLine2 : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.city}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.city ? userDetail?.result?.city : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.state}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.state ? userDetail?.result?.state : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.country}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.country?.title ? userDetail?.result?.country?.title : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.postalCode}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.postalCode ? userDetail?.result?.postalCode : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.longitude}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.longitude ? userDetail?.result?.longitude : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.latitude}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.latitude ? userDetail?.result?.latitude : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.officeDistanceSingleTrip}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.homeToOfficeDistanceSingleTrip ? userDetail?.result?.homeToOfficeDistanceSingleTrip : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.officeDistanceRoundTrip}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.homeToOfficeDistanceRoundTrip ? userDetail?.result?.homeToOfficeDistanceRoundTrip : 'N/A'}</span>
                  </div>
                </div>
                <div className="col-md-6">
                  {roleID === constraintConfig.roleID.role4 &&
                    <div className='d-flex mb-4'>
                      <label className='fw-semibold text-muted w-150px'>{labelKey.reportPermision}:</label>
                      <span className="fs-7 text-dark">{userDetail?.result?.reportPermision === true ?
                        <span className="badge badge-light-success fs-7 fw-semibold">{labelKey.allowed}</span> :
                        <span className="badge badge-light-danger fs-7 fw-semibold">{labelKey.notAllowed}</span>}</span>
                    </div>
                  }
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.allowedExpenseType}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.expenseType?.value ? userDetail?.result?.expenseType?.value : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.locationType}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.locationType?.value ? userDetail?.result?.locationType?.value : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.timeZone}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.userTimeZone?.title ? userDetail?.result?.userTimeZone?.title : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.distancePreference}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.distancePreference?.value ? userDetail?.result?.distancePreference?.value : 'N/A'}</span>
                  </div>
                  <div className='d-flex mb-4'>
                    <label className='fw-semibold text-muted w-150px'>{labelKey.notificationPreference}:</label>
                    <span className='fw-bold fs-6 me-2'>{userDetail?.result?.notificationPreference?.title ? userDetail?.result?.country?.title : 'N/A'}</span>
                  </div>
                  <div>
                    <h4 className='fw-bold'>Delegation Detail</h4>
                    <div className='table-responsive'>
                      <table className="table align-middle gs-0 gy-4">
                        <thead>
                          <tr className='fw-bold text-muted bg-light'>
                            <th className='ps-4'>{labelKey.delegateFrom}</th>
                            <th>{labelKey.delegateStartDate}</th>
                            <th className='min-w-140px'>{labelKey.delegateEndDate}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!isLoading &&
                            <>
                              {getAllDelegationManager?.result?.length > 0 ? <>
                                {getAllDelegationManager?.result?.map((delagation: any, index: any) => (
                                  <tr key={index}>
                                    <td>
                                      <div className='d-flex align-items-center'>
                                        <div className='symbol symbol-40px me-5'>
                                          <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                                          >
                                            {delagation?.firstName?.charAt(0)}
                                          </div>
                                        </div>
                                        <div className='d-flex justify-content-start flex-column'>
                                          <span className='text-dark fw-semibold  mb-1 fs-6 text-capitalize'>
                                            {delagation?.firstName} {delagation?.lastName}
                                          </span>
                                          <span className='text-muted fw-semibold text-muted d-block fs-7 text-lowercase'>
                                            {delagation?.email}
                                          </span>
                                        </div>
                                      </div>
                                    </td>
                                    <td><DateComp formattedDate={delagation?.delegateStartDate} /></td>
                                    <td><DateComp formattedDate={delagation?.delegateEndDate} /></td>
                                  </tr>
                                ))}
                              </>
                                :
                                <tr>
                                  <td colSpan={3}>
                                    <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                                      {labelKey.noMatchingRecordsFound}
                                    </div>
                                  </td>
                                </tr>
                              }
                            </>}
                          {isLoading && (
                            <tr>
                              <td colSpan={8} className="text-center">{labelKey.loading} ....</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {(roleID === constraintConfig.roleID.role5 || roleID === constraintConfig.roleID.role4) &&
              <div className="col-xl-4">
                <div className='border border-gray-300 border-dashed rounded p-5 h-100'>
                  <h4 className='fw-bold'>Workflow Approvers Detail ({data?.result?.workflowTypeName} - Workflow)</h4>
                  {data?.result?.workflowTypeId !== 3 &&
                    <div className='table-responsive'>
                      <table className="table align-middle gs-0 gy-4">
                        <thead>
                          <tr className='fw-bold text-muted bg-light'>
                            <th className='ps-4'>{labelKey.level}</th>
                            <th>{labelKey.approvers}</th>
                            <th className='min-w-140px'>{labelKey.maximumAmount}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!isLoading &&
                            <>
                              {data?.result?.workflowApproversData?.length > 0 ? <>
                                {data?.result?.workflowApproversData?.map((approverData: any, index: any) => (
                                  <tr key={index}>
                                    <td className='ps-4'>{approverData?.approverLevel}</td>
                                    <td>
                                      <div className='d-flex align-items-center'>
                                        <div className='symbol symbol-40px me-5'>
                                          <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                                          >
                                            {approverData?.fullName?.charAt(0)}
                                          </div>

                                        </div>
                                        <div className='d-flex justify-content-start flex-column'>
                                          <span className='text-dark fw-semibold  mb-1 fs-6 text-capitalize'>
                                            {approverData?.fullName}
                                          </span>
                                          <span className='text-muted fw-semibold text-muted d-block fs-7 text-lowercase'>
                                            {approverData?.managerEmail}
                                          </span>
                                        </div>
                                      </div>
                                    </td>
                                    <td><CurrencyComp amount={approverData?.mgrApproveMaxLimit} /></td>
                                  </tr>
                                ))}
                              </>
                                :
                                <tr>
                                  <td colSpan={3}>
                                    <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                                      {labelKey.noMatchingRecordsFound}
                                    </div>
                                  </td>
                                </tr>
                              }
                            </>}
                          {isLoading && (
                            <tr>
                              <td colSpan={8} className="text-center">{labelKey.loading} ....</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.fullName}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.firstName} {userDetail && userDetail?.result?.middleName} {userDetail && userDetail?.result?.lastName}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey?.employeeId}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.employeeId} </span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey?.bcEmployeeId}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.bcEmployeeId} </span>
            </div>
          </div> */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.email}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>{userDetail && userDetail?.result?.email}</span>
            </div>
          </div> */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.role}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {userDetail && userDetail?.result.userRole?.roleName}
              </span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.organization}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {userDetail && userDetail?.result.userOrg?.userInOrgName}
              </span>
            </div>
          </div> */}

          {/* {roleID === constraintConfig.roleID.role5 && roleID === constraintConfig.roleID.role5 &&
            <div className='row mb-7'>
              <label className='col-lg-4 fw-semibold text-muted'>{labelKey.manager}</label>
              <div className='col-lg-8'>
                <span className='fw-bold fs-6 text-dark'>
                  {userDetail && userDetail?.result?.managerName}
                </span>
              </div>
            </div>
          } */}
          {/* {roleID === constraintConfig.roleID.role4 &&
            <div className='row mb-7'>
              <label className='col-lg-4 fw-semibold text-muted'>{labelKey?.approval$Limit}</label>
              <div className='col-lg-8'>
                <span className='fw-bold fs-6 text-dark'>
                  {userDetail ? userDetail?.result?.mgrApproveMaxLimit : "_"}
                </span>
              </div>
            </div>
          } */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.contactNo}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail ? userDetail?.result?.cellPhone : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.businessPhone}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail ? userDetail?.result?.businessPhone : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.officeLocation}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.location?.value ? userDetail?.result?.location?.value : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.department}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.department?.title ? userDetail?.result?.department?.title : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.division}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.division?.title ? userDetail?.result?.division?.title : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              {labelKey.designation}
            </label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.designation?.title ? userDetail?.result?.designation?.title : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.country}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.country?.title ? userDetail?.result?.country?.title : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.city}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.city ? userDetail?.result?.city : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.addressLine1}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.addressLine1 ? userDetail?.result?.addressLine1 : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.addressLine2}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.addressLine2 ? userDetail?.result?.addressLine2 : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.latitude}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.latitude ? userDetail?.result?.latitude : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.longitude}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.longitude ? userDetail?.result?.longitude : 'N/A'}</span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.homeToOfficeDistanceRoundTrip}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>
                {userDetail?.result?.homeToOfficeDistanceRoundTrip ? userDetail?.result?.homeToOfficeDistanceRoundTrip : 'N/A'} &nbsp;
                {getPreferences?.result?.distancePreferences?.title ? getPreferences?.result?.distancePreferences?.title : 'N/A'}
              </span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.homeToOfficeDistanceSingleTrip}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>
                {userDetail?.result?.homeToOfficeDistanceSingleTrip ? userDetail?.result?.homeToOfficeDistanceSingleTrip : 'N/A'}
                &nbsp;
                {getPreferences?.result?.distancePreferences?.title ? getPreferences?.result?.distancePreferences?.title : 'N/A'}
              </span>
            </div>
          </div> */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.state}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.state ? userDetail?.result?.state : 'N/A'}</span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.postalCode}</label>
            <div className='col-lg-8 d-flex align-items-center'>
              <span className='fw-bold fs-6 me-2'>{userDetail?.result?.postalCode ? userDetail?.result?.postalCode : 'N/A'}</span>
            </div>
          </div> */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.notificationPreference}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {getPreferences?.result?.notificationPreferences?.title ? getPreferences?.result?.notificationPreferences?.title : 'N/A'}
              </span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.distancePreference}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {getPreferences?.result?.distancePreferences?.title ? getPreferences?.result?.distancePreferences?.title : 'N/A'}
              </span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>{labelKey.timeZone}</label>
            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {userDetail?.result?.userTimeZone?.title ? userDetail?.result?.userTimeZone?.title : 'N/A'}
              </span>
            </div>
          </div> */}
          {/* {roleID === constraintConfig.roleID.role4 &&
            <div className='row mb-7'>
              <label className='col-lg-4 fw-semibold text-muted'>{labelKey.reportPermision}</label>
              <div className='col-lg-8'>
                <span className="fs-7 text-dark">{getPreferences?.result?.reportPermision === true ?
                  <span className="badge badge-light-success fs-7 fw-semibold">{labelKey.allowed}</span> :
                  <span className="badge badge-light-danger fs-7 fw-semibold">{labelKey.notAllowed}</span>}</span>
              </div>
            </div>
          } */}
          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>Department</label>

            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>
                {userDetail && userDetail.result.department?.title}
              </span>
            </div>
          </div>
          <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>Designation</label>

            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark '>
                {userDetail && userDetail.result.designation?.title}
              </span>
            </div>
          </div> */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>
              Country
              <i
                className='fas fa-exclamation-circle ms-1 fs-7'
                data-bs-toggle='tooltip'
                title='Country of origination'
              ></i>
            </label>

            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>Germany</span>
            </div>
          </div> */}

          {/* <div className='row mb-7'>
            <label className='col-lg-4 fw-semibold text-muted'>Communication</label>

            <div className='col-lg-8'>
              <span className='fw-bold fs-6 text-dark'>Email, Phone</span>
            </div>
          </div> */}

          {/* <div className='row mb-10'>
            <label className='col-lg-4 fw-semibold text-muted'>Allow Changes</label>

            <div className='col-lg-8'>
              <span className='fw-semibold fs-6'>Yes</span>
            </div>
          </div> */}

          {/* <div className='notice d-flex bg-light-warning rounded border-warning border border-dashed p-6'>
            <KTSVG
              path='icons/duotune/general/gen044.svg'
              className='svg-icon-2tx svg-icon-warning me-4'
            />
            <div className='d-flex flex-stack flex-grow-1'>
              <div className='fw-semibold'>
                <h4 className='text-gray-800 fw-bold'>We need your attention!</h4>
                <div className='fs-6 text-gray-600'>
                  Your payment was declined. To start using tools, please
                  <Link className='fw-bold' to='/crafted/account/settings'>
                    {' '}
                    Add Payment Method
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* <div className='row gy-10 gx-xl-10'>
        <div className='col-xl-6'>
          <ChartsWidget1 className='card-xxl-stretch mb-5 mb-xl-10' />
        </div>

        <div className='col-xl-6'>
          <TablesWidget1 className='card-xxl-stretch mb-5 mb-xl-10' />
        </div>
      </div> */}

      {/* <div className='row gy-10 gx-xl-10'>
        <div className='col-xl-6'>
          <ListsWidget5 className='card-xxl-stretch mb-5 mb-xl-10' />
        </div>

        <div className='col-xl-6'>
          <TablesWidget5 className='card-xxl-stretch mb-5 mb-xl-10' />
        </div>
      </div> */}
    </>
  )
}
