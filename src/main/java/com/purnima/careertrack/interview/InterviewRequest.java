package com.purnima.careertrack.interview;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;
public record InterviewRequest(@NotNull Long applicationId,@NotNull @Future LocalDateTime scheduledAt,@NotBlank @Size(max=40) String interviewType,@Size(max=2000) String notes){}