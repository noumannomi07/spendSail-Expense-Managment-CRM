// useRouteChange.js
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useRouteChange(callback: any) {
    const location = useLocation();

    useEffect(() => {
        const unlisten = callback(location);

        return () => {
            unlisten(); // Unsubscribe or "unlisten" to route changes
        };
    }, [location, callback]);
}
