package com.ohmeal.reservation.service;

import com.ohmeal.reservation.common.exception.BusinessException;
import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.dto.AdminLoginDTO;
import com.ohmeal.reservation.model.vo.LoginVO;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class AdminService {
  private final OhmealProperties properties;
  private final JwtService jwtService;

  public AdminService(OhmealProperties properties, JwtService jwtService) {
    this.properties = properties;
    this.jwtService = jwtService;
  }

  public LoginVO login(AdminLoginDTO dto) {
    String username = StringUtils.hasText(dto.username()) ? dto.username() : properties.getAdmin().getUsername();
    if (!constantTimeEquals(username, properties.getAdmin().getUsername())
        || !constantTimeEquals(dto.password(), properties.getAdmin().getPassword())) {
      throw new BusinessException("Invalid admin credentials");
    }
    return new LoginVO(jwtService.createAdminToken(username), jwtService.expiresInSeconds());
  }

  private boolean constantTimeEquals(String left, String right) {
    byte[] leftDigest = digest(left);
    byte[] rightDigest = digest(right);
    return MessageDigest.isEqual(leftDigest, rightDigest);
  }

  private byte[] digest(String value) {
    try {
      MessageDigest messageDigest = MessageDigest.getInstance("SHA-256");
      return messageDigest.digest(value.getBytes(StandardCharsets.UTF_8));
    } catch (Exception exception) {
      throw new IllegalStateException("Unable to compare credentials", exception);
    }
  }
}
