package com.ohmeal.reservation.controller;

import com.ohmeal.reservation.common.Result;
import com.ohmeal.reservation.service.StripeWebhookService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments/stripe")
public class StripeWebhookController {
  private final StripeWebhookService stripeWebhookService;

  public StripeWebhookController(StripeWebhookService stripeWebhookService) {
    this.stripeWebhookService = stripeWebhookService;
  }

  @PostMapping(value = "/webhook", consumes = MediaType.APPLICATION_JSON_VALUE)
  public Result<Void> webhook(
      @RequestBody String payload,
      @RequestHeader("Stripe-Signature") String signature
  ) {
    stripeWebhookService.handle(payload, signature);
    return Result.success(null);
  }
}
