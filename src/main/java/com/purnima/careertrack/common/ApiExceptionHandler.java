package com.purnima.careertrack.common;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;
@RestControllerAdvice
public class ApiExceptionHandler{
 public record ApiError(Instant timestamp,int status,String error,String message,Map<String,String> fieldErrors){}
 @ExceptionHandler(NotFoundException.class) ResponseEntity<ApiError> missing(NotFoundException e){return ResponseEntity.status(404).body(new ApiError(Instant.now(),404,"Not Found",e.getMessage(),Map.of()));}
 @ExceptionHandler(MethodArgumentNotValidException.class) ResponseEntity<ApiError> invalid(MethodArgumentNotValidException e){
  Map<String,String> f=new TreeMap<>();e.getBindingResult().getFieldErrors().forEach(x->f.putIfAbsent(x.getField(),x.getDefaultMessage()));
  return ResponseEntity.badRequest().body(new ApiError(Instant.now(),400,"Validation Failed","Please correct the highlighted fields.",f));
 }
 @ExceptionHandler(DataIntegrityViolationException.class) ResponseEntity<ApiError> conflict(DataIntegrityViolationException e){return ResponseEntity.status(409).body(new ApiError(Instant.now(),409,"Conflict","The request conflicts with stored data.",Map.of()));}
}