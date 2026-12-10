package com.citaya.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.citaya.dto.CreateAppointmentRequest;
import com.citaya.model.Appointment;
import com.citaya.model.AppointmentStatus;
import com.citaya.notification.NotificationClient;
import com.citaya.notification.NotificationType;
import com.citaya.repository.AppointmentRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository repository;
    private final NotificationClient notificationClient;

    public AppointmentService(AppointmentRepository repository, NotificationClient notificationClient) {
        this.repository = repository;
        this.notificationClient = notificationClient;
    }

    @Transactional(readOnly = true)
    public List<Appointment> list() {
        return repository.findAllByOrderByScheduledAtAsc();
    }

    @Transactional
    public Appointment create(CreateAppointmentRequest request) {
        Appointment appointment = new Appointment(
                request.clientName().trim(),
                request.clientEmail().trim(),
                request.scheduledAt(),
                blankToNull(request.reason()));
        appointment.setStatus(AppointmentStatus.SCHEDULED);
        Appointment saved = repository.save(appointment);
        notificationClient.send(NotificationType.CONFIRMED, saved);
        return saved;
    }

    @Transactional
    public Appointment cancel(Long id) {
        Appointment appointment = repository.findById(id)
                .orElseThrow(() -> new NotFoundException("La cita " + id + " no existe"));
        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new ConflictException("La cita " + id + " ya está cancelada");
        }
        appointment.setStatus(AppointmentStatus.CANCELLED);
        Appointment saved = repository.save(appointment);
        notificationClient.send(NotificationType.CANCELLED, saved);
        return saved;
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
