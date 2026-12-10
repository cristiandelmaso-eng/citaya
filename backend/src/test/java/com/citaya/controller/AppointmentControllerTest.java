package com.citaya.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import com.citaya.model.Appointment;
import com.citaya.model.AppointmentStatus;
import com.citaya.repository.AppointmentRepository;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AppointmentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AppointmentRepository repository;

    @BeforeEach
    void cleanDatabase() {
        repository.deleteAll();
    }

    private static String future(int days) {
        return LocalDateTime.now().plusDays(days).truncatedTo(ChronoUnit.MINUTES).toString();
    }

    private static String body(String name, String email, String scheduledAt) {
        return """
                {"clientName": "%s", "clientEmail": "%s", "scheduledAt": "%s", "reason": "Control"}
                """.formatted(name, email, scheduledAt);
    }

    @Test
    void createValidAppointmentReturns201() throws Exception {
        mockMvc.perform(post("/api/appointments").contentType(MediaType.APPLICATION_JSON)
                        .content(body("Ana", "ana@example.com", future(1))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.clientName").value("Ana"))
                .andExpect(jsonPath("$.status").value("SCHEDULED"));
    }

    @Test
    void createWithInvalidEmailReturns400() throws Exception {
        mockMvc.perform(post("/api/appointments").contentType(MediaType.APPLICATION_JSON)
                        .content(body("Ana", "no-es-correo", future(1))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("El correo no es válido"));
    }

    @Test
    void createWithPastDateReturns400() throws Exception {
        mockMvc.perform(post("/api/appointments").contentType(MediaType.APPLICATION_JSON)
                        .content(body("Ana", "ana@example.com", future(-1))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("La fecha debe ser futura"));
    }

    @Test
    void createWithBlankNameReturns400() throws Exception {
        mockMvc.perform(post("/api/appointments").contentType(MediaType.APPLICATION_JSON)
                        .content(body("  ", "ana@example.com", future(1))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("El nombre es obligatorio"));
    }

    @Test
    void listReturnsAppointmentsOrderedByDate() throws Exception {
        LocalDateTime now = LocalDateTime.now();
        repository.save(new Appointment("Lejana", "c@example.com", now.plusDays(10), null));
        repository.save(new Appointment("Próxima", "a@example.com", now.plusDays(1), null));

        mockMvc.perform(get("/api/appointments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].clientName").value("Próxima"))
                .andExpect(jsonPath("$[1].clientName").value("Lejana"));
    }

    @Test
    void cancelReturns200AndThen409() throws Exception {
        Appointment saved = repository.save(
                new Appointment("Ana", "ana@example.com", LocalDateTime.now().plusDays(1), null));

        mockMvc.perform(patch("/api/appointments/{id}/cancel", saved.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value(AppointmentStatus.CANCELLED.name()));

        mockMvc.perform(patch("/api/appointments/{id}/cancel", saved.getId()))
                .andExpect(status().isConflict());
    }

    @Test
    void cancelUnknownIdReturns404() throws Exception {
        mockMvc.perform(patch("/api/appointments/{id}/cancel", 9999))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").exists());
    }
}
