package com.citaya.repository;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import com.citaya.model.Appointment;
import com.citaya.model.AppointmentStatus;

// Usa el H2 en modo MySQL de application-test.properties, con la migración de Flyway
@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ActiveProfiles("test")
class AppointmentRepositoryTest {

    @Autowired
    private AppointmentRepository repository;

    // El H2 de pruebas se comparte entre clases: se limpia para no ver citas de otras pruebas
    @BeforeEach
    void cleanDatabase() {
        repository.deleteAll();
    }

    @Test
    void savesAppointmentAsScheduled() {
        Appointment saved = repository.saveAndFlush(
                new Appointment("Ana Pérez", "ana@example.com", LocalDateTime.now().plusDays(1), "Control"));

        Appointment found = repository.findById(saved.getId()).orElseThrow();

        assertThat(found.getClientName()).isEqualTo("Ana Pérez");
        assertThat(found.getStatus()).isEqualTo(AppointmentStatus.SCHEDULED);
        assertThat(found.getCreatedAt()).isNotNull();
    }

    @Test
    void listsAppointmentsFromNearestToFarthest() {
        LocalDateTime now = LocalDateTime.now();
        repository.save(new Appointment("Lejana", "c@example.com", now.plusDays(10), null));
        repository.save(new Appointment("Próxima", "a@example.com", now.plusDays(1), null));
        repository.save(new Appointment("Media", "b@example.com", now.plusDays(5), null));

        List<Appointment> result = repository.findAllByOrderByScheduledAtAsc();

        assertThat(result).extracting(Appointment::getClientName)
                .containsExactly("Próxima", "Media", "Lejana");
    }
}
