package com.purnima.careertrack.interview;
import com.purnima.careertrack.application.*;
import com.purnima.careertrack.common.NotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
@Service
@Transactional
public class InterviewService{
    private final InterviewRepository interviews;private final JobApplicationRepository applications;
    public InterviewService(InterviewRepository interviews,JobApplicationRepository applications){this.interviews=interviews;this.applications=applications;}
    public InterviewResponse create(InterviewRequest r){
        JobApplication a=applications.findById(r.applicationId()).orElseThrow(()->new NotFoundException("Application "+r.applicationId()+" was not found."));
        return InterviewResponse.from(interviews.save(new Interview(a,r.scheduledAt(),r.interviewType().trim(),r.notes())));
    }
    @Transactional(readOnly=true) public List<InterviewResponse> list(){return interviews.findAllByOrderByScheduledAtAsc().stream().map(InterviewResponse::from).toList();}
    public void delete(long id){if(!interviews.existsById(id))throw new NotFoundException("Interview "+id+" was not found.");interviews.deleteById(id);}
}