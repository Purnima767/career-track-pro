package com.purnima.careertrack.interview;
import com.purnima.careertrack.application.JobApplication;
import jakarta.persistence.*;
import java.time.*;
@Entity
@Table(name="interviews")
public class Interview {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="application_id",nullable=false) private JobApplication application;
    @Column(nullable=false) private LocalDateTime scheduledAt;
    @Column(nullable=false,length=40) private String interviewType;
    @Column(length=2000) private String notes;
    protected Interview(){}
    public Interview(JobApplication application,LocalDateTime scheduledAt,String interviewType,String notes){
        this.application=application;this.scheduledAt=scheduledAt;this.interviewType=interviewType;this.notes=notes;
    }
    public Long getId(){return id;} public JobApplication getApplication(){return application;} public LocalDateTime getScheduledAt(){return scheduledAt;}
    public String getInterviewType(){return interviewType;} public String getNotes(){return notes;}
}