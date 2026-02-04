package com.example.hospital.service;

import com.example.hospital.entity.Billing;
import com.example.hospital.repository.BillingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BillingService {
    @Autowired
    private BillingRepository billingRepository;

    public List<Billing> getAllBills() {
        return billingRepository.findAll();
    }

    public Billing saveBill(Billing bill) {
        return billingRepository.save(bill);
    }

    public Billing getBillById(Long id) {
        return billingRepository.findById(id).orElse(null);
    }
}
