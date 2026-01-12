import { useParams } from 'react-router-dom';
import { useGetSingleUserQuery } from '../../../services/authApi'
import labelKey from "../../localization/label.json"

const SingleUserDetailPage = () => {

    const { id } = useParams();
    const { data: singleUserData, isLoading: singleUserDataIsLoading } = useGetSingleUserQuery(id);
    
    return (
        <>
         <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className='card mb-5'>
                        <div className='card-body py-8'>
                            <div className="row">
                                <div
                                    className="col-md-12">
                                    <h1 className='mb-5'>{labelKey.userDetails}:</h1>

                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.name}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.firstName}
                                         {singleUserData && singleUserData?.result?.middleName} 
                                         {singleUserData && singleUserData?.result?.lastName}</p>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.email}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.email}</p>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.cellPhone}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.cellPhone}</p>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.businessPhone}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.businessPhone}</p>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.businessExt}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.businessExt}</p>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <h4 className="w-50">{labelKey.status}:</h4>
                                        <p>{singleUserData && singleUserData?.result?.active == true ? "Active" : "In Active"}</p>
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

export default SingleUserDetailPage