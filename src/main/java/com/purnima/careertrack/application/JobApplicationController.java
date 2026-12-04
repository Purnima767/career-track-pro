package com.purnima.careertrack.application;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
@RestController
@RequestMapping("/api/v1/applications")
public class JobApplicationController{
    private final JobApplicationService service;
    public JobApplicationController(JobApplicationService service){this.service=service;}
    @GetMapping public Page<JobApplicationResponse> list(@RequestParam(defaultValue="0")int page,@RequestParam(defaultValue="10")int size,
      @RequestParam(defaultValue="createdAt")String sortBy,@RequestParam(defaultValue="desc")String direction,
      @RequestParam(required=false)ApplicationStatus status,@RequestParam(required=false)String company){
        return service.list(page,size,sortBy,direction,status,company);
    }
    @GetMapping("/{id}") public JobApplicationResponse get(@PathVariable long id){return service.get(id);}
    @PostMapping public ResponseEntity<JobApplicationResponse> create(@Valid @RequestBody JobApplicationRequest r){
        var created=service.create(r);return ResponseEntity.created(URI.create("/api/v1/applications/"+created.id())).body(created);
    }
    @PutMapping("/{id}") public JobApplicationResponse update(@PathVariable long id,@Valid @RequestBody JobApplicationRequest r){return service.update(id,r);}
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){service.delete(id);return ResponseEntity.noContent().build();}
    @GetMapping("/summary") public java.util.Map<String,Long> summary(){return service.summary();}
    @GetMapping(value="/export.csv",produces="text/csv")
    public ResponseEntity<byte[]> exportCsv(){
        StringBuilder csv=new StringBuilder("id,company,role,location,status,appliedDate,notes\n");
        for(var a:service.exportAll()) csv.append(a.id()).append(',').append(cell(a.company())).append(',').append(cell(a.role())).append(',')
            .append(cell(a.location())).append(',').append(a.status()).append(',').append(a.appliedDate()).append(',').append(cell(a.notes())).append('\n');
        return ResponseEntity.ok().header(HttpHeaders.CONTENT_DISPOSITION,"attachment; filename=applications.csv")
            .contentType(new MediaType("text","csv",StandardCharsets.UTF_8)).body(csv.toString().getBytes(StandardCharsets.UTF_8));
    }
    private String cell(String value){if(value==null)return "";return "\""+value.replace("\"","\"\"")+"\"";}
}