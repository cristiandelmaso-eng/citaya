package com.citaya.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.citaya.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findAllByOrderByScheduledAtAsc();
}
