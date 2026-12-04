package com.purnima.careertrack.interview;
import java.time.LocalDateTime;
public record InterviewResponse(Long id,Long applicationId,String company,String role,LocalDateTime scheduledAt,String interviewType,String notes){
    public static InterviewResponse from(Interview i){return new InterviewResponse(i.getId(),i.getApplication().getId(),i.getApplication().getCompany(),i.getApplication().getRole(),i.getScheduledAt(),i.getInterviewType(),i.getNotes());}
}