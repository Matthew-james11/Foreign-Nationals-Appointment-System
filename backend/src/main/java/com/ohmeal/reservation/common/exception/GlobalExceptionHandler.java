package com.ohmeal.reservation.common.exception;

import com.ohmeal.reservation.common.result.Result;
import jakarta.validation.ConstraintViolationException;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindException;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
  private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

  @ExceptionHandler(BusinessException.class)
  public ResponseEntity<Result<Void>> handleBusinessException(BusinessException exception) {
    return ResponseEntity.badRequest().body(Result.error(exception.getMessage()));
  }

  @ExceptionHandler({MethodArgumentNotValidException.class, BindException.class})
  public ResponseEntity<Result<Void>> handleValidationException(Exception exception) {
    String message;
    if (exception instanceof MethodArgumentNotValidException methodArgumentNotValidException) {
      message = methodArgumentNotValidException.getBindingResult().getFieldErrors().stream()
          .map(error -> error.getField() + " " + error.getDefaultMessage())
          .collect(Collectors.joining("; "));
    } else if (exception instanceof BindException bindException) {
      message = bindException.getBindingResult().getFieldErrors().stream()
          .map(error -> error.getField() + " " + error.getDefaultMessage())
          .collect(Collectors.joining("; "));
    } else {
      message = "Invalid request";
    }
    return ResponseEntity.badRequest().body(Result.error(message));
  }

  @ExceptionHandler(ConstraintViolationException.class)
  public ResponseEntity<Result<Void>> handleConstraintViolationException(ConstraintViolationException exception) {
    String message = exception.getConstraintViolations().stream()
        .map(violation -> violation.getPropertyPath() + " " + violation.getMessage())
        .collect(Collectors.joining("; "));
    return ResponseEntity.badRequest().body(Result.error(message));
  }

  @ExceptionHandler(SecurityException.class)
  public ResponseEntity<Result<Void>> handleSecurityException(SecurityException exception) {
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Result.error(exception.getMessage()));
  }

  @ExceptionHandler(NoResourceFoundException.class)
  public ResponseEntity<Result<Void>> handleNoResourceFoundException(NoResourceFoundException exception) {
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Result.error("Resource not found"));
  }

  @ExceptionHandler(DataAccessException.class)
  public ResponseEntity<Result<Void>> handleDataAccessException(DataAccessException exception) {
    log.error("Database operation failed", exception);
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Result.error("Database operation failed"));
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<Result<Void>> handleException(Exception exception) {
    log.error("Unhandled backend error", exception);
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Result.error("Internal server error"));
  }
}
