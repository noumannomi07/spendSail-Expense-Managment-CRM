import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../../hooks';
import { selectAuth } from '../../../features/authSlice';
import { constraintConfig } from '../../../constraintConfig';
import UserEmailReport from './UserEmailReport';
import { PageTitle } from '../../../_metronic/layout/core';
import labelKey from '../../localization/label.json';

const UserEmailReportWrapper: React.FC = () => {
    const { roleID, reportPermision } = useAppSelector(selectAuth);

    const hasExportReportAccess =
        roleID === constraintConfig.roleID.role4 ||
        roleID === constraintConfig.roleID.role10 ||
        roleID === constraintConfig.roleID.role2 ||
        roleID === constraintConfig.roleID.roleIDAdmin;

    if (!hasExportReportAccess) {
        return <Navigate to="/dashboard" replace />;
    }
    return (
        <>
            <PageTitle breadcrumbs={[]}>{labelKey.userEmailExpenseReport}</PageTitle>
            <UserEmailReport />
        </>
    )
};

export default UserEmailReportWrapper;
