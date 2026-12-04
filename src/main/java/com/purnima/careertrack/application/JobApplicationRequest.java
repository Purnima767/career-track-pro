package com.purnima.careertrack.application;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
public record JobApplicationRequest(
    @NotBlank @Size(max=120) String company,
    @NotBlank @Size(max=120) String role,
    @Size(max=100) String location,
    ApplicationStatus status,
    @PastOrPresent LocalDate appliedDate,
    @Size(max=2000) String notes
) {}