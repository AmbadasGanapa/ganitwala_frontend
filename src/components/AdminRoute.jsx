import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';

const AdminRoute = () => {
    const [status, setStatus] = useState('checking');

    useEffect(() => {
        const checkAdmin = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setStatus('blocked');
                return;
            }

            try {
                const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setStatus(response.data.role === 'ADMIN' ? 'allowed' : 'blocked');
            } catch {
                setStatus('blocked');
            }
        };

        checkAdmin();
    }, []);

    if (status === 'checking') {
        return <div className="flex min-h-[40vh] items-center justify-center text-sm text-gray-600">Checking admin access...</div>;
    }

    return status === 'allowed' ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;
