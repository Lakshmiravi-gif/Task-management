import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import 'bootstrap/dist/css/bootstrap.min.css';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function onSubmitForm(event) {
        event.preventDefault();
        if (!username || !password) {
            alert("Please fill all fields!");
            return;
        }
        navigate("/dashboard");
    }

    return (
        <div className="d-flex justify-content-center align-items-center bg-light vh-100">
            <div className="p-3 bg-white shadow rounded">
                <form className="p-4" onSubmit={onSubmitForm}>
                    <div className="mb-3">
                        <label>Username</label>
                        <input type="text" className="form-control"
                               placeholder="Enter Username"
                               onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" register
                               className="form-control"
                               placeholder="Enter Password"
                               onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button className="btn btn-success w-100">Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;