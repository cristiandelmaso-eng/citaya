package com.citaya.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.citaya.dto.CreateAppointmentRequest;
import com.citaya.model.Appointment;
import com.citaya.model.AppointmentStatus;
import com.citaya.notification.NotificationClient;
import com.citaya.notification.NotificationType;
import com.citaya.repository.AppointmentRepository;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceTest {

    @Mock
    private AppointmentRepository repository;

    @Mock
    private NotificationClient notificationClient;

    @InjectMocks
    private AppointmentService service;

    private static Appointment appointment() {
        return new Appointment("Ana", "ana@example.com", LocalDateTime.now().plusDays(1), "Control");
    }

    @Test
    void createSavesAppointmentAsScheduled() {
        when(repository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));
        var request = new CreateAppointmentRequest(" Ana ", "ana@example.com",
                LocalDateTime.now().plusDays(1), "  ");

        Appointment created = service.create(request);

        assertThat(created.getStatus()).isEqualTo(AppointmentStatus.SCHEDULED);
        assertThat(created.getClientName()).isEqualTo("Ana");
        assertThat(created.getReason()).isNull();
        verify(repository).save(created);
        verify(notificationClient).send(NotificationType.CONFIRMED, created);
    }

    @Test
    void listReturnsRepositoryOrder() {
        List<Appointment> ordered = List.of(appointment(), appointment());
        when(repository.findAllByOrderByScheduledAtAsc()).thenReturn(ordered);

        assertThat(service.list()).isSameAs(ordered);
    }

    @Test
    void cancelChangesStatusToCancelled() {
        Appointment existing = appointment();
        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.save(existing)).thenReturn(existing);

        Appointment cancelled = service.cancel(1L);

        assertThat(cancelled.getStatus()).isEqualTo(AppointmentStatus.CANCELLED);
        verify(notificationClient).send(NotificationType.CANCELLED, existing);
    }

    @Test
    void cancelUnknownIdThrowsNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.cancel(99L)).isInstanceOf(NotFoundException.class);
        verify(repository, never()).save(any());
    }

    @Test
    void cancelAlreadyCancelledThrowsConflict() {
        Appointment existing = appointment();
        existing.setStatus(AppointmentStatus.CANCELLED);
        when(repository.findById(1L)).thenReturn(Optional.of(existing));

        assertThatThrownBy(() -> service.cancel(1L)).isInstanceOf(ConflictException.class);
        verify(repository, never()).save(any());
        verifyNoInteractions(notificationClient);
    }
}
