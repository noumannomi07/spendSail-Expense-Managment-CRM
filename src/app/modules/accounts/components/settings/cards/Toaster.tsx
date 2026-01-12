import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleToast } from '../../../../../../features/toastSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
interface NotificationsRootState {
    toast: {
        showToast: boolean;
    };
}

const Toaster = () => {
    const [initialRender, setInitialRender] = useState(true);
    const showToast = useSelector((state: NotificationsRootState) => state.toast.showToast);
    const dispatch = useDispatch();

    useEffect(() => {
        // Retrieve the value from localStorage on initial render
        const savedValue = localStorage.getItem('showToast');
        if (savedValue !== null) {
            dispatch(toggleToast(JSON.parse(savedValue)));
        }
        setInitialRender(false);
    }, [dispatch]);

    useEffect(() => {
        // Save the value to localStorage whenever showToast changes
        if (!initialRender) {
            localStorage.setItem('showToast', JSON.stringify(showToast));
        }
    }, [showToast, initialRender]);

    const handleToggle = () => {
        dispatch(toggleToast()); // Dispatch the action to toggle the showToast value
    };
    const showToastMessage = () => {
        if (showToast) {
            // Logic to display toast message
        }
    };
    return (
        <>
            <div>
                {showToast && <ToastContainer autoClose={1000} />}
                <div className='form-check form-check-solid'>
                    <input
                        className='form-check-input'
                        type='checkbox'
                        checked={showToast}
                        onChange={handleToggle}
                    />
                    <label
                        className='form-check-label ps-2'
                    >
                        Toast
                    </label>
                    {/* <button onClick={showToastMessage}>Show Toast</button> */}
                </div>
            </div>
        </>
    )
}

export default Toaster