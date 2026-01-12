import { useEffect, useState } from 'react';
import { selectAuth } from '../../../../../../features/authSlice';
import { useAppSelector } from '../../../../../../hooks';
import { useGetSingleOrganizationQuery } from '../../../../../../services/OrganizationApi';
import { UpdateOrgModal } from '../../../../../pages/organization/update-org-stepper/UpdateOrgModal';

const OrganizationSetting = () => {
    const { userInOrgId } = useAppSelector(selectAuth);
    const [showUpdateOrgModal, setShowUpdateOrgModal] = useState(false)
    const [editOrgData, setEditOrgData] = useState({});
    const editOrgHandler = () => {
        setShowUpdateOrgModal((prev) => !prev);
    };
    const { data, isLoading, refetch } = useGetSingleOrganizationQuery(userInOrgId);
    useEffect(() => {
        if (showUpdateOrgModal === false) {
            refetch();
        }
    }, [showUpdateOrgModal])

    return (
        <>
            <UpdateOrgModal show={showUpdateOrgModal} handleClose={() => setShowUpdateOrgModal(false)} data={editOrgData} />
            <div className='card mb-5 mb-xl-10'>
                <div
                    className='card-header border-0 cursor-pointer'
                    role='button'
                    data-bs-toggle='collapse'
                    data-bs-target='#worflow_setting'
                    aria-expanded='true'
                    aria-controls='worflow_setting'
                >
                    <div className='card-title m-0'>
                        <h3 className='fw-bold m-0'>Organization</h3>
                    </div>
                </div>

                <div id='worflow_setting' className='collapse show '>
                    <div className='card-body border-top px-9 py-10 '>
                        <div className='d-flex justify-content-between align-items-center'>
                            <p className='fs-6 fw-bold mb-0'>Organization Update</p>
                            <button
                                className='btn btn-light btn-active-light-primary'
                                onClick={() => {
                                    setEditOrgData(data?.result);
                                    editOrgHandler();
                                }}
                            >
                                Update Organization
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default OrganizationSetting