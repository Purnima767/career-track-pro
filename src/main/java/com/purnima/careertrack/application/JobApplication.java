package com.purnima.careertrack.application;
import jakarta.persistence.*;
import java.time.*;
@Entity
@Table(name="job_applications",indexes=@Index(name="idx_application_status",columnList="status"))
public class JobApplication {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=120) private String company;
    @Column(nullable=false,length=120) private String role;
    @Column(length=100) private String location;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private ApplicationStatus status=ApplicationStatus.SAVED;
    private LocalDate appliedDate;
    @Column(length=2000) private String notes;
    @Column(nullable=false,updatable=false) private Instant createdAt=Instant.now();
    protected JobApplication(){}
    public JobApplication(String company,String role,String location,ApplicationStatus status,LocalDate appliedDate,String notes){
        this.company=company;this.role=role;this.location=location;this.status=status;this.appliedDate=appliedDate;this.notes=notes;
    }
    public Long getId(){return id;} public String getCompany(){return company;} public String getRole(){return role;}
    public String getLocation(){return location;} public ApplicationStatus getStatus(){return status;}
    public LocalDate getAppliedDate(){return appliedDate;} public String getNotes(){return notes;} public Instant getCreatedAt(){return createdAt;}
    public void update(String company,String role,String location,ApplicationStatus status,LocalDate appliedDate,String notes){
        this.company=company;this.role=role;this.location=location;this.status=status;this.appliedDate=appliedDate;this.notes=notes;
    }
}