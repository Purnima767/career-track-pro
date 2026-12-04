package com.purnima.careertrack.application;
import com.purnima.careertrack.common.NotFoundException;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;
@Service
@Transactional
public class JobApplicationService{
    private final JobApplicationRepository repo;
    public JobApplicationService(JobApplicationRepository repo){this.repo=repo;}
    @Transactional(readOnly=true)
    public Page<JobApplicationResponse> list(int page,int size,String sortBy,String direction,ApplicationStatus status,String company){
        if(page<0)throw new IllegalArgumentException("Page must be zero or greater.");
        if(size<1||size>100)throw new IllegalArgumentException("Page size must be between 1 and 100.");
        String safe=Set.of("company","role","status","appliedDate","createdAt").contains(sortBy)?sortBy:"createdAt";
        Pageable pageable=PageRequest.of(page,size,"asc".equalsIgnoreCase(direction)?Sort.by(safe).ascending():Sort.by(safe).descending());
        Page<JobApplication> results;
        if(status!=null)results=repo.findByStatus(status,pageable);
        else if(company!=null&&!company.isBlank())results=repo.findByCompanyContainingIgnoreCase(company,pageable);
        else results=repo.findAll(pageable);
        return results.map(JobApplicationResponse::from);
    }
    public JobApplicationResponse create(JobApplicationRequest r){
        JobApplication a=new JobApplication(r.company().trim(),r.role().trim(),r.location(),r.status()==null?ApplicationStatus.APPLIED:r.status(),r.appliedDate()==null?LocalDate.now():r.appliedDate(),r.notes());
        return JobApplicationResponse.from(repo.save(a));
    }
    @Transactional(readOnly=true)
    public JobApplicationResponse get(long id){return JobApplicationResponse.from(repo.findById(id).orElseThrow(()->new NotFoundException("Application "+id+" was not found.")));}
    public JobApplicationResponse update(long id,JobApplicationRequest r){
        JobApplication a=repo.findById(id).orElseThrow(()->new NotFoundException("Application "+id+" was not found."));
        a.update(r.company().trim(),r.role().trim(),r.location(),r.status()==null?a.getStatus():r.status(),r.appliedDate()==null?a.getAppliedDate():r.appliedDate(),r.notes());
        return JobApplicationResponse.from(a);
    }
    public void delete(long id){if(!repo.existsById(id))throw new NotFoundException("Application "+id+" was not found.");repo.deleteById(id);}
    @Transactional(readOnly=true)
    public Map<String,Long> summary(){Map<String,Long> m=new LinkedHashMap<>();for(ApplicationStatus s:ApplicationStatus.values())m.put(s.name(),repo.countByStatus(s));return m;}
    @Transactional(readOnly=true)
    public List<JobApplicationResponse> exportAll(){return repo.findAll(Sort.by(Sort.Direction.DESC,"createdAt")).stream().map(JobApplicationResponse::from).toList();}
}