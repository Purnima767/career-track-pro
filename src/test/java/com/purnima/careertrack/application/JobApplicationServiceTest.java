package com.purnima.careertrack.application;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
@ExtendWith(MockitoExtension.class)
class JobApplicationServiceTest{
 @Mock JobApplicationRepository repo;@InjectMocks JobApplicationService service;
 @Test void summaryIncludesEveryStatus(){
  when(repo.countByStatus(any())).thenReturn(0L);
  assertEquals(ApplicationStatus.values().length,service.summary().size());
 }
}