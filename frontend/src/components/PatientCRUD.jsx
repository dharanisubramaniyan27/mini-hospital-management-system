import React, { useState, useEffect } from 'react';
import { patientService } from '../api/service';

const PatientCRUD = () => {
    const [patients, setPatients] = useState([]);
    const [patient, setPatient] = useState({ name: '', age: '', gender: '', phone: '' });
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        const res = await patientService.getAll();
        setPatients(res.data);
    };

    const handleChange = (e) => {
        setPatient({ ...patient, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await patientService.save(patient);
        setPatient({ name: '', age: '', gender: '', phone: '' });
        setEditing(false);
        loadPatients();
    };

    const handleEdit = (p) => {
        setPatient(p);
        setEditing(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await patientService.delete(id);
            loadPatients();
        }
    };

    return (
        <div>
            <h3>Patient Management</h3>
            <div className="card mb-4 shadow-sm">
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-4">
                            <input type="text" name="name" className="form-control" placeholder="Name" value={patient.name} onChange={handleChange} required />
                        </div>
                        <div className="col-md-2">
                            <input type="number" name="age" className="form-control" placeholder="Age" value={patient.age} onChange={handleChange} required />
                        </div>
                        <div className="col-md-2">
                            <select name="gender" className="form-select" value={patient.gender} onChange={handleChange} required>
                                <option value="">Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <input type="text" name="phone" className="form-control" placeholder="Phone" value={patient.phone} onChange={handleChange} required />
                        </div>
                        <div className="col-md-1">
                            <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'}</button>
                        </div>
                    </form>
                </div>
            </div>

            <table className="table table-hover shadow-sm">
                <thead className="table-light">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.age}</td>
                            <td>{p.gender}</td>
                            <td>{p.phone}</td>
                            <td>
                                <button className="btn btn-sm btn-info me-2" onClick={() => handleEdit(p)}>Edit</button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PatientCRUD;
