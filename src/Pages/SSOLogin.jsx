import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../components/API';

const SSOLogin = () => {
    const navigate = useNavigate();
    const path = window.location.pathname;
    const token = path.split("/")[2];
    const [error, setError] = useState('');

    console.log("token", token);

    const handlePassSubmit = async () => {
        const baseURl = import.meta.env.VITE_API_URL;
        const apiPath = '/sso/loginssouser';
        const Passwordurl = `${baseURl}${apiPath}`;
        const passwordBody = {
            key: token
        };
        console.log("body", passwordBody);
        console.log("url", Passwordurl);

        try {
            const response = await API(Passwordurl, passwordBody);
            console.log("response", response);

            if (response && response.Result_value.token) {
                navigate('/dashboard');
                localStorage.setItem('token', token);
                localStorage.setItem('id', response.Result_value.user_id);
                console.log("Navigating to home page");
            } else {
                setError('Wrong password');
            }
        } catch (error) {
            console.error('Error during authentication:', error);
            setError('Error during authentication');
        }
    };

    // useEffect(() => {
    //     handlePassSubmit();
    // }, [token]);

    return (
        <div>
            <h2></h2>
            {error && (
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg">
                    <p className="text-lg font-semibold">{error}</p>
                </div>
            )}
        </div>
    );
};

export default SSOLogin;
