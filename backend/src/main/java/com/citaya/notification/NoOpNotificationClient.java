package com.citaya.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.citaya.model.Appointment;

/** Se usa cuando NOTIFIER_URL está vacío: no envía nada, solo lo anota en el log. */
public class NoOpNotificationClient implements NotificationClient {

    private static final Logger log = LoggerFactory.getLogger(NoOpNotificationClient.class);

    @Override
    public void send(NotificationType type, Appointment appointment) {
        log.info("NOTIFIER_URL vacío: no se envía el correo {} de la cita {} a {}",
                type, appointment.getId(), appointment.getClientEmail());
    }
}
