package com.antigravity.feesystem.controller;

import com.antigravity.feesystem.entity.FeePayment;
import com.antigravity.feesystem.repository.FeePaymentRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.common.PDRectangle;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

@RestController
@RequestMapping("/payments")
public class ReceiptController {

    @Autowired
    private FeePaymentRepository feePaymentRepository;

    @GetMapping("/{id}/receipt")
    @Transactional(readOnly = true)
    public ResponseEntity<byte[]> generateReceipt(@PathVariable Long id) {
        Optional<FeePayment> maybe = feePaymentRepository.findById(id);
        if (!maybe.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }

        FeePayment p = maybe.get();

        try (PDDocument doc = new PDDocument(); ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PDPage page = new PDPage(PDRectangle.LETTER);
            doc.addPage(page);

            PDPageContentStream cs = new PDPageContentStream(doc, page);

            // Header
            cs.beginText();
            cs.setFont(PDType1Font.HELVETICA_BOLD, 18);
            cs.newLineAtOffset(50, 720);
            cs.showText("Fee Payment Receipt");
            cs.endText();

            // Draw details
            cs.beginText();
            cs.setFont(PDType1Font.HELVETICA, 11);
            cs.newLineAtOffset(50, 690);

            cs.showText("Receipt #: " + p.getPaymentId());
            cs.newLineAtOffset(0, -15);

            String studentName = "N/A";
            if (p.getStudentFee() != null && p.getStudentFee().getStudent() != null) {
                studentName = p.getStudentFee().getStudent().getFirstName() + " " + p.getStudentFee().getStudent().getLastName();
            }
            cs.showText("Student: " + studentName);
            cs.newLineAtOffset(0, -15);

            String course = "N/A";
            if (p.getStudentFee() != null && p.getStudentFee().getFeeStructure() != null) {
                course = p.getStudentFee().getFeeStructure().getCourseName();
            }
            cs.showText("Course: " + course);
            cs.newLineAtOffset(0, -15);

            String paymentDate = p.getPaymentDate() != null ? p.getPaymentDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")) : "N/A";
            cs.showText("Payment Date: " + paymentDate);
            cs.newLineAtOffset(0, -15);

            cs.showText(String.format("Amount Paid: $%.2f", p.getAmountPaid() != null ? p.getAmountPaid() : 0.0));
            cs.newLineAtOffset(0, -15);

            cs.showText("Payment Mode: " + (p.getPaymentMode() != null ? p.getPaymentMode().name() : "N/A"));
            cs.newLineAtOffset(0, -15);

            cs.showText("Transaction Ref: " + (p.getTransactionReference() != null ? p.getTransactionReference() : "-"));
            cs.newLineAtOffset(0, -25);

            cs.setFont(PDType1Font.HELVETICA_OBLIQUE, 10);
            cs.showText("Thank you for your payment. This is a system generated receipt.");
            cs.endText();

            cs.close();

            doc.save(baos);
            byte[] pdfBytes = baos.toByteArray();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDisposition(ContentDisposition.builder("attachment").filename("receipt_" + p.getPaymentId() + ".pdf").build());

            return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}
