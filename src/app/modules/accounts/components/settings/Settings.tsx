import { constraintConfig } from '../../../../../constraintConfig';
import { selectAuth } from '../../../../../features/authSlice';
import { useAppSelector } from '../../../../../hooks';
import CacheClearSetting from './cards/CacheClearSetting';
import { Notifications } from './cards/Notifications';
import OrganizationSetting from './cards/OrganizationSetting';
import { ProfileDetails } from './cards/ProfileDetails';
import { SignInMethod } from './cards/SignInMethod';
import UserWorkflowSetting from './cards/UserWorkflowSetting';

export function Settings() {
  const { roleID } = useAppSelector(selectAuth)

  return (
    <>
      <ProfileDetails />
      {(roleID === constraintConfig.roleID.role2) &&
        <>
          <OrganizationSetting />
          {/* <CacheClearSetting /> */}
        </>
      }
      <div className="row">
        <div className="col-md-6 h-100">
          <SignInMethod />
        </div>
        <div className="col-md-6 h-100">
          {(roleID !== constraintConfig.roleID.role1 && roleID !== constraintConfig.roleID.role10) &&
            <Notifications />
          }
        </div>
      </div>
      {/* <ConnectedAccounts /> */}
      {/* <EmailPreferences /> */}
      {/* {(roleID === constraintConfig.roleID.role5 || roleID === constraintConfig.roleID.role4) &&
        <UserWorkflowSetting />
      } */}

      {/* <DeactivateAccount /> */}
    </>
  )
}
