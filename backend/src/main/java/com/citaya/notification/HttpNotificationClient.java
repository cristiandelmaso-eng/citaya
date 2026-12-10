package com.citaya.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.web.client.RestClient;

import com.citaya.model.Appointment;

/** Llama al Cloudflare Worker (POST /notify) con el token compartido. */
public class HttpNotificationClient implements NotificationClient {

    private static final Logger log = LoggerFactory.getLogger(HttpNotificationClient.class);

    record Payload(String type, String to, String clientName, String scheduledAt, String reason) {
    }

    private final RestClient restClient;
    private final String notifierUrl;
    private final String token;

    public HttpNotificationClient(RestClient.Builder builder, String notifierUrl, String token) {
        this.restClient = builder.build();
        this.notifierUrl = notifierUrl;
        this.token = token;
    }

    @Override
    public void send(NotificationType type, Appointment appointment) {
        Payload payload = new Payload(
                type.name(),
                appointment.getClientEmail(),
                appointment.getClientName(),
                appointment.getScheduledAt().toString(),
                appointment.getReason());
        try {
            restClient.post()
                    .uri(notifierUrl)
                    .header("X-Notify-Token", token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();
            log.info("Correo {} enviado para la cita {}", type, appointment.getId());
        } catch (Exception ex) {
            log.warn("No se pudo enviar el correo {} de la cita {}: {}", type, appointment.getId(), ex.getMessage());
        }
    }
}
