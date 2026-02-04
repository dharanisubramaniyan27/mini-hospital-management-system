import React, { useState, useEffect } from 'react';
import { appointmentService, patientService, doctorService, billingService } from '../api/service';

const AppointmentBooking = () => {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [appointment, setAppointment] = useState({
        patient: { id: '' },
        doctor: { id: '' },
        appointmentDate: ''
    });
    const [error, setError] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [appRes, patRes, docRes] = await Promise.all([
            appointmentService.getAll(),
            patientService.getAll(),
            doctorService.getAll()
        ]);
        setAppointments(appRes.data);
        setPatients(patRes.data);
        setDoctors(docRes.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await appointmentService.save(appointment);

            // Auto-generate a bill for the appointment
            await billingService.save({
                appointment: res.data,
                amount: 500.0, // Fixed consultation fee
                billingDate: new Date().toISOString()
            });

            setAppointment({ patient: { id: '' }, doctor: { id: '' }, appointmentDate: '' });
            loadData();
            alert('Appointment booked successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Double booking detected or Invalid data!');
        }
    };

    return (
        <div>
            <h3>Book Appointment</h3>
            <div className="card mb-4 shadow-sm">
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-4">
                            <select className="form-select" onChange={(e) => setAppointment({ ...appointment, patient: { id: e.target.value } })} value={appointment.patient.id} required>
                                <option value="">Select Patient</option>
                                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                        </div>
                        <div className="col-md-4">
                            <select className="form-select" onChange={(e) => setAppointment({ ...appointment, doctor: { id: e.target.value } })} value={appointment.doctor.id} required>
                                <option value="">Select Doctor</option>
                                {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <input type="datetime-local" className="form-control" value={appointment.appointmentDate} onChange={(e) => setAppointment({ ...appointment, appointmentDate: e.target.value })} required />
                        </div>
                        <div className="col-md-1">
                            <button type="submit" className="btn btn-success">Book</button>
                        </div>
                    </form>
                </div>
            </div>

            <h5>Upcoming Appointments</h5>
            <table className="table table-sm">
                <thead>
                    <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date & Time</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map(a => (
                        <tr key={a.id}>
                            <td>{a.patient?.name}</td>
                            <td>{a.doctor?.name}</td>
                            <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AppointmentBooking;
