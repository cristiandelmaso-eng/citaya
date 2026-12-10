package com.citaya.notification;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class NotificationConfig {

    private static final Duration TIMEOUT = Duration.ofSeconds(5);

    @Bean
    NotificationClient notificationClient(RestClient.Builder builder,
            @Value("${app.notifier-url}") String notifierUrl,
            @Value("${app.notify-token}") String token) {
        if (notifierUrl == null || notifierUrl.isBlank()) {
            return new NoOpNotificationClient();
        }
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(TIMEOUT);
        factory.setReadTimeout(TIMEOUT);
        return new HttpNotificationClient(builder.requestFactory(factory), notifierUrl, token);
    }
}
