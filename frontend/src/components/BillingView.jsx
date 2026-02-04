import React, { useState, useEffect } from 'react';
import { billingService } from '../api/service';

const BillingView = () => {
    const [bills, setBills] = useState([]);

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {
        const res = await billingService.getAll();
        setBills(res.data);
    };

    return (
        <div>
            <h3>Billing & Invoices</h3>
            <div className="row">
                {bills.map(b => (
                    <div className="col-md-4 mb-3" key={b.id}>
                        <div className="card border-success shadow-sm">
                            <div className="card-header bg-success text-white">Invoice #{b.id}</div>
                            <div className="card-body">
                                <p><strong>Patient:</strong> {b.appointment?.patient?.name}</p>
                                <p><strong>Doctor:</strong> {b.appointment?.doctor?.name}</p>
                                <p><strong>Fee:</strong> ₹{b.amount}</p>
                                <p className="text-muted"><small>Date: {new Date(b.billingDate).toLocaleDateString()}</small></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {bills.length === 0 && <div className="text-center mt-5">No bills generated yet.</div>}
        </div>
    );
};

export default BillingView;
