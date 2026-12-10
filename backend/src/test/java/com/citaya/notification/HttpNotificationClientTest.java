package com.citaya.notification;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.header;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withServerError;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withStatus;

import java.time.LocalDateTime;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import com.citaya.model.Appointment;

class HttpNotificationClientTest {

    private static final String URL = "http://notifier.test/notify";

    private MockRestServiceServer server;
    private HttpNotificationClient client;

    private final Appointment appointment =
            new Appointment("Ana", "ana@example.com", LocalDateTime.of(2027, 1, 15, 10, 30), "Control");

    @BeforeEach
    void setUp() {
        RestClient.Builder builder = RestClient.builder();
        server = MockRestServiceServer.bindTo(builder).build();
        client = new HttpNotificationClient(builder, URL, "secreto");
    }

    @Test
    void sendsTokenAndExpectedJson() {
        server.expect(requestTo(URL))
                .andExpect(method(HttpMethod.POST))
                .andExpect(header("X-Notify-Token", "secreto"))
                .andExpect(content().json("""
                        {"type": "CONFIRMED", "to": "ana@example.com", "clientName": "Ana",
                         "scheduledAt": "2027-01-15T10:30", "reason": "Control"}
                        """, true))
                .andRespond(withStatus(HttpStatus.ACCEPTED));

        client.send(NotificationType.CONFIRMED, appointment);

        server.verify();
    }

    @Test
    void doesNotThrowWhenWorkerFails() {
        server.expect(requestTo(URL)).andRespond(withServerError());

        assertThatCode(() -> client.send(NotificationType.CANCELLED, appointment)).doesNotThrowAnyException();
        server.verify();
    }
}
