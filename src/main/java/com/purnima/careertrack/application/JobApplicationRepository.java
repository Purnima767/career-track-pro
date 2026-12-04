package com.purnima.careertrack.application;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface JobApplicationRepository extends JpaRepository<JobApplication,Long>{
    Page<JobApplication> findByStatus(ApplicationStatus status,Pageable pageable);
    Page<JobApplication> findByCompanyContainingIgnoreCase(String company,Pageable pageable);
    long countByStatus(ApplicationStatus status);
}