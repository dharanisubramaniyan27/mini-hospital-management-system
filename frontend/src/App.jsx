import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './components/Login'
import PatientCRUD from './components/PatientCRUD'
import DoctorList from './components/DoctorList'
import AppointmentBooking from './components/AppointmentBooking'
import BillingView from './components/BillingView'

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <Router>
            <div className="container mt-3">
                <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 rounded px-3 shadow-sm">
                    <div className="container-fluid">
                        <Link className="navbar-brand fw-bold" to="/">🏥 Mini Hospital</Link>
                        <div className="collapse navbar-collapse">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                {user && (
                                    <>
                                        <li className="nav-item"><Link className="nav-link" to="/patients">Patients</Link></li>
                                        <li className="nav-item"><Link className="nav-link" to="/doctors">Doctors</Link></li>
                                        <li className="nav-item"><Link className="nav-link" to="/appointments">Appointments</Link></li>
                                        <li className="nav-item"><Link className="nav-link" to="/billing">Billing</Link></li>
                                    </>
                                )}
                            </ul>
                            <div className="d-flex">
                                {user ? (
                                    <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout ({user.role})</button>
                                ) : (
                                    <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={
                        <div className="text-center mt-5">
                            <h2 className="display-4">Welcome to Mini Hospital</h2>
                            <p className="lead">Manage patients, doctors, and appointments efficiently.</p>
                            {!user && <Link to="/login" className="btn btn-primary btn-lg mt-3">Get Started</Link>}
                        </div>
                    } />
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route path="/patients" element={user ? <PatientCRUD /> : <Navigate to="/login" />} />
                    <Route path="/doctors" element={user ? <DoctorList /> : <Navigate to="/login" />} />
                    <Route path="/appointments" element={user ? <AppointmentBooking /> : <Navigate to="/login" />} />
                    <Route path="/billing" element={user ? <BillingView /> : <Navigate to="/login" />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
