package com.citaya.notification;

import com.citaya.model.Appointment;

/**
 * Envía el correo de una cita. Las implementaciones nunca lanzan excepciones:
 * si el envío falla, la cita igual se guarda y el error solo queda en el log.
 */
public interface NotificationClient {

    void send(NotificationType type, Appointment appointment);
}
