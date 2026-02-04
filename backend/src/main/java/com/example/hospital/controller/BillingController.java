package com.example.hospital.controller;

import com.example.hospital.entity.Billing;
import com.example.hospital.service.BillingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "http://localhost:3000")
public class BillingController {
    @Autowired
    private BillingService billingService;

    @GetMapping
    public List<Billing> getAllBills() {
        return billingService.getAllBills();
    }

    @PostMapping
    public Billing saveBill(@RequestBody Billing bill) {
        return billingService.saveBill(bill);
    }

    @GetMapping("/{id}")
    public Billing getBillById(@PathVariable Long id) {
        return billingService.getBillById(id);
    }
}
