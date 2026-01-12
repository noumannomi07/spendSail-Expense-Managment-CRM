/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/anchor-is-valid */
import { useFormik } from 'formik'
import { useEffect, useRef, useState } from 'react'
import { Modal } from 'react-bootstrap'
import { createPortal } from 'react-dom'
import { toast } from 'react-toastify'
import { StepperComponent } from '../../../../_metronic/assets/ts/components'
import { KTSVG } from '../../../../_metronic/helpers'
import { selectAuth } from '../../../../features/authSlice'
import { useAppSelector } from '../../../../hooks'
import { useUpdateExpenseWithItemsMutation } from '../../../../services/ExpenseApi'

import { constraintConfig } from '../../../../constraintConfig'
import { useGetSingleOrganizationQuery } from '../../../../services/OrganizationApi'
import labelKey from "../../../localization/label.json"
import tosterKey from "../../../localization/toster.json"
import { Step1 } from '../create-app-stepper/old-steps/Step1'
import { Step2 } from '../create-app-stepper/old-steps/Step2'
import { Step5 } from '../create-app-stepper/old-steps/Step5'
import { useSelector } from 'react-redux'
import { RootState } from '../../../../store'
import { useGetAllExpenseTypeQuery } from '../../../../services/GeneralApi'
import { useLazyGetRemainingBudgetOfUserV2Query, useLazyGetRemaningBudgetQuery } from '../../../../services/BudgetApi'
type Props = {
  show: boolean
  handleClose: () => void
  data: any
  expenseItems: any
  refetch?: any
  setShowInnerTable?: any
}

const modalsRoot = document.getElementById('root-modals') || document.body

const OldUpdateExpenseModal = ({ show, handleClose, data, expenseItems, refetch, setShowInnerTable }: Props) => {


  const { userAccountID, userInOrgId } = useAppSelector(selectAuth);
  const uploadReceiptStep2 = useSelector((state: RootState) => state.uploadReceiptStep2);

  const [isStep2Valid, setIsStep2Valid] = useState(false);
  const stepperRef = useRef<HTMLDivElement | null>(null)
  const stepper = useRef<StepperComponent | null>(null)
  const loadStepper = () => {
    stepper.current = StepperComponent.createInsance(stepperRef.current as HTMLDivElement)
  }
  const [updateExpense, { data: updateExpenseData, isLoading, isError, error, isSuccess }] = useUpdateExpenseWithItemsMutation();
  const { data: orgDetail, refetch: orgDetailRefetch } = useGetSingleOrganizationQuery(userInOrgId)
  const { data: getAllExpenseType, refetch: expenseTypeRefetch } = useGetAllExpenseTypeQuery('')

  const currentDate = new Date();
  const initialValues = {
    expenseId: data?.expenseId || 0,
    // expenseType: {
    //   id: 0,
    //   title: ''
    // },
    title: '',
    project: {
      projectId: 0,
      name: ''
    },
    expenseDetail: '',
    reportDate: currentDate.toISOString().split('T')[0],
    expenseStatus: {
      id: 1,
      title: ''
    },
    userAccount: {
      orgUserID: userAccountID,
      firstName: '',
      middleName: '',
      lastName: '',
      email: '',
      imageUrl: ''
    },
    expenseItem: [
      {
        expenseItemId: 0,
        expenseType: {
          id: 0,
          title: ''
        },
        expenseId: 0,
        // expenseSubCategory: {
        //   id: 0,
        //   title: ''
        // },
        expenseCategory: {
          id: 0,
          title: ''
        },
        tripType: {
          id: 0,
          title: ''
        },
        itemDetail: '',
        vendor: {
          vendorId: 0,
          name: '',
          disc: '',
          address: '',
          active: true,
          email: '',
          phone: ''
        },
        isKM: false,
        isMile: false,
        paymentMethod: {
          id: 0,
          title: ''
        },
        currency: {
          id: 0,
          title: ''
        },
        expItemLocation: {
          id: 0,
          title: ''
        },
        amount: 0,
        milage: 0,
        attachmentFile: '',
        file: '',
        itemDate: currentDate.toISOString().split('T')[0],
        startLocation: '',
        endLocation: '',
        invoiceDataDraftId: 0,
        reimbursableDistance: 0,
        startLatLngs: {
          lat: '',
          lng: ''
        },
        endLatLngs: {
          lat: '',
          lng: ''
        },
        mileageRate: '',
        isSplitLineItem: true,
        splitLineItems: [
          {
            splitLineItemId: 0,
            expItemLocation: {
              id: 0,
              title: '',
              locationCode: ''
            },
            amount: '',
            percentage: 0
          }
        ]
      }
    ]
  }

  const [id, setId] = useState(0);
  const [formValues, setFormValues] = useState(initialValues);
  // Store form values when the modal is closed
  const handleModalClose = () => {
    setFormValues(formik.values);
    handleClose();
  };
  useEffect(() => {
    // Restore form values when the modal reopens
    if (show && !data && Object.keys(formValues).length !== 0) {
      formik.setValues(formValues);
    }
    // Update form values based on data received
    if (data && expenseItems) {
      setId(data?.expenseId);
      const updatedExpenseItems = expenseItems.map((item: any) => ({
        ...item,
        // file: item?.attachmentFile, // Use an empty string if file is null
      }));
      formik.setValues({
        ...data,
        expenseItem: updatedExpenseItems,
      });
    } else if (!show) {
      // Reset form values only when closing and it's not an update action
      setId(0);
      formik.resetForm();
    }
  }, [show, data, expenseItems]);

  const formik = useFormik({
    initialValues,
    // validationSchema: validationSchema,
    onSubmit: (values, { resetForm }) => {
      const formData = new FormData();
      formData.append('expenseId', values.expenseId);
      formData.append('title', values.title);
      // formData.append('expenseType.id', String(values.expenseType.id));
      formData.append('reportDate', values.reportDate);
      formData.append('expenseDetail', values.expenseDetail);
      formData.append('userAccount.orgUserID', String(values.userAccount.orgUserID));
      formData.append('expenseStatus.id', String(values.expenseStatus.id));
      values.expenseItem.forEach((item, index) => {
        const keyPrefix = `expenseItem[${index}].`;
        formData.append(`${keyPrefix}expenseItemId`, String(item.expenseItemId));
        formData.append(`${keyPrefix}expenseType.id`, String(item.expenseType.id));
        formData.append(`${keyPrefix}expenseCategory.id`, String(item.expenseCategory.id));
        formData.append(`${keyPrefix}itemDate`, item.itemDate);
        formData.append(`${keyPrefix}currency.id`, String(item.currency.id));
        formData.append(`${keyPrefix}amount`, String(item.amount));
        formData.append(`${keyPrefix}milage`, String(item.milage));
        formData.append(`${keyPrefix}vendor.vendorId`, String(item?.vendor?.vendorId));
        formData.append(`${keyPrefix}isKM`, String(item.isKM));
        formData.append(`${keyPrefix}isMile`, String(item.isMile));
        formData.append(`${keyPrefix}paymentMethod.id`, String(item.paymentMethod.id));
        formData.append(`${keyPrefix}expItemLocation.id`, String(item.expItemLocation.id));
        formData.append(`${keyPrefix}tripType.id`, String(item.tripType.id));
        formData.append(`${keyPrefix}itemDetail`, item.itemDetail);
        formData.append(`${keyPrefix}file`, item.file);
        formData.append(`${keyPrefix}attachmentFile`, item.attachmentFile);
        formData.append(`${keyPrefix}startLocation`, item.startLocation);
        formData.append(`${keyPrefix}endLocation`, item.endLocation);
        formData.append(`${keyPrefix}invoiceDataDraftId`, String(item.invoiceDataDraftId));
        formData.append(`${keyPrefix}startLatLngs.lat`, item?.startLatLngs?.lat);
        formData.append(`${keyPrefix}startLatLngs.lng`, item?.startLatLngs?.lng);
        formData.append(`${keyPrefix}endLatLngs.lat`, item?.endLatLngs?.lat);
        formData.append(`${keyPrefix}endLatLngs.lng`, item?.endLatLngs?.lng);
        formData.append(`${keyPrefix}isSplitLineItem`, String(item.isSplitLineItem));
        formData.append(`${keyPrefix}mileageRate`, item?.mileageRate);

        if (item.isSplitLineItem) {
          item.splitLineItems.forEach((splitItem, splitIndex) => {
            const splitKeyPrefix = `${keyPrefix}splitLineItems[${splitIndex}].`;
            formData.append(`${splitKeyPrefix}splitLineItemId`, String(splitItem.splitLineItemId));
            formData.append(`${splitKeyPrefix}expItemLocation.id`, String(splitItem.expItemLocation.id));
            formData.append(`${splitKeyPrefix}amount`, String(splitItem.amount));
            formData.append(`${splitKeyPrefix}percentage`, splitItem.percentage ? String(splitItem.percentage) : '');
          });
        }
      });
      updateExpense(formData);
      // console.log(values);

    },
  })
  const [flexBudgetTrigger, { data: flexRemaingBudget }] = useLazyGetRemainingBudgetOfUserV2Query({});

  const [rowBudgets, setRowBudgets] = useState<Record<number, any>>({}); // Store results by row.id

  const handleFlexBudgetTrigger = async (rowId: number, expenseDate: string) => {
    try {
      const response = await flexBudgetTrigger({
        userAccountId: userAccountID,
        expenseDate,
      }).unwrap(); // Ensure API response is accessed properly
      setRowBudgets((prev) => ({
        ...prev,
        [rowId]: response?.result?.remainingBudget || 0, // Update only this row's result
      }));
    } catch (error) {
      console.error(`Error fetching budget for row ${rowId}:`, error);
    }
  };
  // Watch changes to `itemDate` and `expenseType` using useEffect
  useEffect(() => {
    Object.keys(formik.values.expenseItem || {}).forEach((rowId: any) => {
      const row = formik.values.expenseItem[rowId];
      if (row?.expenseType?.id === constraintConfig.expenseType.flex && row?.itemDate) {
        handleFlexBudgetTrigger(Number(rowId), row.itemDate); // Trigger API call
      }
    });
  }, [formik.values.expenseItem]);
  // console.log('expenseItems:', expenseItems);
  // console.log('data:', data);
  // console.log('formik.values:', formik.values);


  // useEffect(() => {
  //   if (isSuccess) {
  //     toast.success('Expense Update Successfully');
  //     handleClose()
  //   }
  // }, [isSuccess]);
  useEffect(() => {
    if (isSuccess) {
      const responseData = (updateExpenseData as any)?.message;
      const successMessage = responseData;
      toast.success(successMessage);
      handleClose();
      refetch();
      if (setShowInnerTable) {
        setShowInnerTable(null)
      }

    }
  }, [isSuccess, updateExpenseData]);


  useEffect(() => {
    if (isError && error) {
      let errorMessage: string = 'Something went wrong';

      if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
        errorMessage = (error.data as { message: string }).message;
      }
      toast.error(errorMessage);
    }
  }, [isError, error]);

  const prevStep = () => {
    if (!stepper.current) {
      return
    }

    stepper.current.goPrev()
  }

  useEffect(() => {
    let isValid = true;
    for (const item of formik?.values?.expenseItem) {
      if (!item?.expenseCategory?.id ||
        item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && orgDetail?.result?.receiptReqMinAmnt < item?.amount && !item?.attachmentFile ||
        !item?.itemDate ||
        !item?.currency?.id ||
        item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && !item?.amount ||
        item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && orgDetail?.result?.expPolicyMaxLimit < item?.amount ||
        item?.expenseCategory?.id === constraintConfig.expenseCategoryID.mileage && !item?.milage ||
        item?.expenseCategory?.id === constraintConfig.expenseCategoryID.mileage && !item?.tripType?.id ||
        item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && !item?.vendor?.vendorId ||
        item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && !item?.expItemLocation?.id ||
        !item?.paymentMethod?.id) {
        isValid = false;
        break;
      }
    }
    setIsStep2Valid(isValid);
  }, [formik?.values?.expenseItem]);
  const nextStep = () => {
    if (!stepper.current) {
      return;
    }

    if (stepper.current.currentStepIndex === 1) {
      // Check if Step 1 fields are valid
      // if (!formik.values?.expenseType?.id) {
      //   toast.error(tosterKey.expenseTypeIsRequired);
      //   return;
      // } else 
      if (!formik.values?.title || formik.values.title.trim() === "") {
        toast.error(tosterKey.reportNameIsRequired);
        return;
      } else if (formik.values.title.trim().length > 80) {
        toast.error(tosterKey.reportNameNotExceed80Characters);
        return;
      } else if (formik.values?.title.length > 80) {
        toast.error(tosterKey.reportShouldNotExceed80Characters);
        return;
      } else if (!formik.values?.reportDate) {
        toast.error(tosterKey.enterAValidReportingPeriod);
        return;
      }
      else if (formik.values?.expenseDetail?.trim().length > 500) {
        toast.error(tosterKey.purposeOfExpenseMustNotExceed500Characters);
        return;
      }
    }
    else if (stepper.current.currentStepIndex === 2) {

      // Extract remarks with index
      const remarksListing = Object.entries(uploadReceiptStep2).map(([rowId, rowData]) => ({
        rowId: parseInt(rowId), // Ensure rowId is a number
        remarks: rowData.remarks
      }));


      // Iterate over each expense item
      for (let index = 0; index < formik.values.expenseItem.length; index++) {
        const item = formik.values.expenseItem[index];
        const remarks = remarksListing.find(r => r.rowId === index)?.remarks;
        // const flexBudgetAmount = Number(item.amount || 0) + Number(rowBudgets[index] || 0);
        // console.log(`flexBudgetAmount  for Item ${index + 1}`, flexBudgetAmount);

        if (remarks === "bank lineitem") {
          toast.error('It is a bank receipt. Please add another receipt for Item ' + (index + 1));
          return;
        }
        if (!item.expenseType.id) {
          toast.error(tosterKey.expenseTypeIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (item.expenseType.id === constraintConfig.expenseType.flex && rowBudgets[index] === 0) {
          toast.error(tosterKey.youDontHaveAFlexBudget + ` for Item ${index + 1}`);
          return;
        } else if (!item?.expenseCategory?.id || item?.expenseCategory?.id === constraintConfig.categoriesId.other) {
          toast.error(tosterKey.categoryIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) !== '14' && orgDetail?.result?.receiptReqMinAmnt < item?.amount && !item?.attachmentFile) {
          toast.error(tosterKey.recieptIsRequired + ` for Item ${index + 1}`);
          return;
        }
        else if (!item?.itemDate) {
          toast.error(tosterKey.dateIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (!item?.currency?.id) {
          toast.error(tosterKey.currencyIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) !== '14' && !item?.amount) {
          toast.error(tosterKey.amountIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) !== '14' && orgDetail?.result?.expPolicyMaxLimit < item?.amount) {
          toast.error(tosterKey.AmountExceedAccordingToExpensePolicyLimit + ` for Item ${index + 1}`);
          return;
        } else if (item?.expenseCategory?.id === 14 && !item?.tripType?.id) {
          toast.error(tosterKey.tripTypeIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) === '14' && !item?.milage) {
          toast.error(tosterKey.startAndEndLocationIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) !== '14' && !item?.vendor?.vendorId) {
          toast.error(tosterKey.vendorIsRequired + ` for Item ${index + 1}`);
          return;
        } else if (String(item?.expenseCategory?.id) !== '14' && !item?.expItemLocation?.id) {
          toast.error(tosterKey.locationIsRequired + ` for Item ${index + 1}`);
          return;
        }
        else if (!item?.paymentMethod?.id) {
          toast.error(tosterKey.paymentMethodIsRequired + ` for Item ${index + 1}`);
          return;
        }
        else if (item.itemDetail?.trim().length > 500) {
          toast.error(tosterKey.expenseItemDetailMustNotExceed500Characters + ` for Item ${index + 1}`);
          return;
        }

        if (item.splitLineItems.length > 0) {
          for (let i = 0; i < item.splitLineItems.length; i++) {
            const splitItem = item.splitLineItems[i];

            // Check if split line item should be validated
            if (splitItem.amount && !splitItem.expItemLocation?.id && item.isSplitLineItem) {
              toast.error(`Location is required for split line item ${i + 1} in Item ${index + 1}`);
              return;
            }
          }
        }

        // Validate required fields within splitLineItem only if isSplitLineItem is true
        if (item.isSplitLineItem) {
          for (let i = 0; i < item.splitLineItems.length; i++) {
            const splitItem = item.splitLineItems[i];

            if (!splitItem.expItemLocation?.id) {
              toast.error(`Location is required for split line item ${i + 1} in Item ${index + 1}`);
              return;
            }
            if (!splitItem.amount || Number(splitItem.amount) <= 0) {
              toast.error(`Amount is required and must be greater than 0 for split line item ${i + 1} in Item ${index + 1}`);
              return;
            }
          }

          // Check if split amount matches the total amount
          const totalSplitAmount = item.splitLineItems?.reduce((sum, lineItem) => sum + (parseFloat(lineItem.amount) || 0), 0);
          const roundedTotalSplitAmount = Math.round(totalSplitAmount * 100) / 100;
          const totalAmount = Number(item.amount);
          const remainingAmount = totalAmount - roundedTotalSplitAmount;
          const roundedRemainingAmount = Math.round(remainingAmount * 100) / 100;

          if (roundedRemainingAmount !== 0) {
            toast.error(`${tosterKey.splitAmountMustMatchTotalAmount} for Item ${index + 1}`);
            return;
          }
        }


      }
    }
    else if (stepper.current.currentStepIndex === 2) {
      // Check if all fields in expenseItem array are valid
      let isValid = true;
      formik.values.expenseItem.forEach((item) => {
        if (!item?.expenseCategory?.id ||
          item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && orgDetail?.result?.receiptReqMinAmnt < item?.amount && !item?.attachmentFile ||
          !item?.itemDate ||
          !item?.currency?.id ||
          item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && !item?.amount ||
          item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && orgDetail?.result?.expPolicyMaxLimit < item?.amount ||
          item?.expenseCategory?.id === constraintConfig.expenseCategoryID.mileage && !item?.milage ||
          item?.expenseCategory?.id === constraintConfig.expenseCategoryID.mileage && !item?.tripType?.id ||
          item?.expenseCategory?.id !== constraintConfig.expenseCategoryID.mileage && !item?.expItemLocation?.id ||
          !item?.paymentMethod?.id) {
          isValid = false;
          return;
        }
      });

      setIsStep2Valid(isValid);

      if (!isValid) {
        // Show toaster if validation fails
        toast.error(tosterKey.pleaseFillInAllFieldsForEachExpenseItem);
        return;
      }
    }

    stepper.current.goNext();
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && stepper.current?.currentStepIndex !== 3) {  // assuming 4 steps, index of last step is 3
      event.preventDefault();
    }
  }

  const handleNavClick = (index: any) => {
    stepper.current?.goto(index)
  }

  return createPortal(
    <Modal
      id='kt_modal_create_app'
      tabIndex={-1}
      aria-hidden='true'
      dialogClassName='modal-dialog custom-modal-size modal-dialog-centered'
      show={show}
      onHide={handleClose}
      onEntered={loadStepper}
      backdrop="static"
    >
      <div className='modal-header'>
        <h2>Update Expense ({data ? data?.trackingId : null}) </h2>
        {/* begin::Close */}
        <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleModalClose}>
          <KTSVG className='svg-icon-1' path='/media/icons/duotune/arrows/arr061.svg' />
        </div>
        {/* end::Close */}
      </div>

      <div className='modal-body px-lg-10'>
        {/*begin::Stepper */}
        <div
          ref={stepperRef}
          className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid'
          id='kt_modal_create_app_stepper'
        >
          {/* begin::Aside*/}
          <div className='d-flex justify-content-center justify-content-xl-start flex-row-auto w-100 w-xl-300px'>
            {/* begin::Nav*/}
            <div className='stepper-nav ps-lg-10'>
              {/* begin::Step 1*/}
              <div className='stepper-item cursor-pointer current' data-kt-stepper-element='nav' onClick={() => handleNavClick(1)}>
                {/* begin::Wrapper*/}
                <div className='stepper-wrapper'>
                  {/* begin::Icon*/}
                  <div className='stepper-icon w-40px h-40px'>
                    <i className='stepper-check fas fa-check'></i>
                    <span className='stepper-number'>1</span>
                  </div>
                  {/* end::Icon*/}

                  {/* begin::Label*/}
                  <div className='stepper-label'>
                    <h3 className='stepper-title'>{labelKey.expenseReport}</h3>

                    <div className='stepper-desc'>{labelKey.addExpenseDetails}</div>
                  </div>
                  {/* end::Label*/}
                </div>
                {/* end::Wrapper*/}

                {/* begin::Line*/}
                <div className='stepper-line h-40px'></div>
                {/* end::Line*/}
              </div>
              {/* end::Step 1*/}

              {/* begin::Step 2*/}
              <div className='stepper-item cursor-pointer' data-kt-stepper-element='nav' onClick={() => handleNavClick(2)}>
                <div className='stepper-wrapper'>
                  <div className='stepper-icon w-40px h-40px'>
                    <i className='stepper-check fas fa-check'></i>
                    <span className='stepper-number'>2</span>
                  </div>

                  <div className='stepper-label'>
                    <h3 className='stepper-title'>{labelKey.expenseItems}</h3>
                    <div className='stepper-desc'>{labelKey.addExpenseItems}</div>
                  </div>
                </div>
                <div className='stepper-line h-40px'></div>
              </div>
              {/* end::Step 2*/}

              {/* begin::Step 5*/}
              <div className='stepper-item cursor-pointer' data-kt-stepper-element='nav' onClick={() => handleNavClick(3)}>
                {/* begin::Wrapper*/}
                <div className='stepper-wrapper'>
                  {/* begin::Icon*/}
                  <div className='stepper-icon w-40px h-40px'>
                    <i className='stepper-check fas fa-check'></i>
                    <span className='stepper-number'>3</span>
                  </div>
                  {/* end::Icon*/}

                  {/* begin::Label*/}
                  <div className='stepper-label'>
                    <h3 className='stepper-title'>{labelKey.overview}</h3>

                    <div className='stepper-desc'>{labelKey.reviewAndSubmit}</div>
                  </div>
                  {/* end::Label*/}
                </div>
                {/* end::Wrapper*/}
              </div>
              {/* end::Step 5*/}
            </div>
            {/* end::Nav*/}
          </div>
          {/* begin::Aside*/}

          {/*begin::Content */}
          <div className='flex-row-fluid pb-lg-5'>
            {/*begin::Form */}
            <form noValidate id='kt_modal_create_app_form'
              onSubmit={formik.handleSubmit}
              onKeyDown={handleKeyDown}
              className='position-relative'>
              <Step1 formik={formik} expenseItems={expenseItems} getAllExpenseType={getAllExpenseType} />
              <Step2 formik={formik} isStep2Valid={isStep2Valid} data={id} orgDetail={orgDetail} getAllExpenseType={getAllExpenseType} show={show}
                rowBudgets={rowBudgets}
                handleFlexBudgetTrigger={handleFlexBudgetTrigger} />
              <Step5 formik={formik} />

              {/*begin::Actions */}
              <div className='d-flex flex-stack pt-10'>
                <div className='me-2'>
                  <button
                    type='button'
                    className='btn btn-lg btn-light-primary me-3'
                    data-kt-stepper-action='previous'
                    onClick={prevStep}
                  >
                    <KTSVG
                      path='/media/icons/duotune/arrows/arr063.svg'
                      className='svg-icon-3 me-1'
                    />{' '}
                    {labelKey.back}
                  </button>
                </div>
                <div>
                  {/* <button
                    type='submit'
                    className='btn btn-lg btn-primary'
                    data-kt-stepper-action='submit'
                    disabled={isLoading}
                  >
                    <span className='indicator-label'>{labelKey.save} </span>
                  </button> */}
                  {!isLoading ?
                    <>
                      <button
                        type='submit'
                        className='btn btn-lg btn-primary me-3'
                        data-kt-stepper-action='submit'
                        disabled={isLoading}
                        onClick={() => {
                          formik.setFieldValue('expenseStatus.id', 1);
                        }}
                      >
                        <span className='indicator-label'>{labelKey.saveAsDraft}</span>
                      </button>
                      <button
                        className='btn btn-lg btn-primary'
                        data-kt-stepper-action='submit'
                        onClick={() => {
                          formik.setFieldValue('expenseStatus.id', 2);
                        }}
                        disabled={isLoading}
                      >
                        <span className='indicator-label'>{labelKey.submitForApproval}</span>
                      </button>
                    </> :
                    <button className='btn btn-lg btn-primary' disabled={isLoading}>
                      {isLoading && (
                        <span className='indicator-progress' style={{ display: 'block' }}>
                          {labelKey.pleaseWait}{' '}
                          <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                        </span>
                      )}
                    </button>
                  }
                  <button
                    type='button'
                    className='btn btn-lg btn-primary'
                    data-kt-stepper-action='next'
                    onClick={nextStep}
                  >
                    {labelKey.nextStep}{' '}
                    <KTSVG
                      path='/media/icons/duotune/arrows/arr064.svg'
                      className='svg-icon-3 ms-1 me-0'
                    />
                  </button>
                </div>
              </div>
              {/*end::Actions */}
            </form>
            {/*end::Form */}
          </div>
          {/*end::Content */}
        </div>
        {/* end::Stepper */}
      </div>
    </Modal>,
    modalsRoot
  )
}

export { OldUpdateExpenseModal }

