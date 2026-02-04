import React, { useState, useEffect } from 'react';
import { doctorService } from '../api/service';

const DoctorList = () => {
    const [doctors, setDoctors] = useState([]);
    const [doctor, setDoctor] = useState({ name: '', specialization: '', availableTime: '' });

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        const res = await doctorService.getAll();
        setDoctors(res.data);
    };

    const handleChange = (e) => {
        setDoctor({ ...doctor, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await doctorService.save(doctor);
        setDoctor({ name: '', specialization: '', availableTime: '' });
        loadDoctors();
    };

    return (
        <div>
            <h3>Doctor Management</h3>
            <div className="card mb-4 shadow-sm">
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-4">
                            <input type="text" name="name" className="form-control" placeholder="Name" value={doctor.name} onChange={handleChange} required />
                        </div>
                        <div className="col-md-4">
                            <input type="text" name="specialization" className="form-control" placeholder="Specialization" value={doctor.specialization} onChange={handleChange} required />
                        </div>
                        <div className="col-md-3">
                            <input type="text" name="availableTime" className="form-control" placeholder="Available Time (e.g., 10AM-1PM)" value={doctor.availableTime} onChange={handleChange} required />
                        </div>
                        <div className="col-md-1">
                            <button type="submit" className="btn btn-primary">Add</button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="row">
                {doctors.map((d) => (
                    <div className="col-md-4 mb-3" key={d.id}>
                        <div className="card h-100 shadow-sm border-0">
                            <div className="card-body">
                                <h5 className="card-title text-primary">{d.name}</h5>
                                <h6 className="card-subtitle mb-2 text-muted">{d.specialization}</h6>
                                <p className="card-text">
                                    <small>Available: {d.availableTime}</small>
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorList;
