package com.purnima.careertrack.application;
import java.time.*;
public record JobApplicationResponse(Long id,String company,String role,String location,ApplicationStatus status,LocalDate appliedDate,String notes,Instant createdAt){
    public static JobApplicationResponse from(JobApplication a){return new JobApplicationResponse(a.getId(),a.getCompany(),a.getRole(),a.getLocation(),a.getStatus(),a.getAppliedDate(),a.getNotes(),a.getCreatedAt());}
}