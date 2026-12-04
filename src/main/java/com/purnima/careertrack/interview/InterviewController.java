package com.purnima.careertrack.interview;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;
@RestController
@RequestMapping("/api/v1/interviews")
public class InterviewController{
    private final InterviewService service;
    public InterviewController(InterviewService service){this.service=service;}
    @GetMapping public List<InterviewResponse> list(){return service.list();}
    @PostMapping public ResponseEntity<InterviewResponse> create(@Valid @RequestBody InterviewRequest r){
        var created=service.create(r);return ResponseEntity.created(URI.create("/api/v1/interviews/"+created.id())).body(created);
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable long id){service.delete(id);return ResponseEntity.noContent().build();}
}