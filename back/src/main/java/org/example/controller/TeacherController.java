package org.example.controller;

import lombok.RequiredArgsConstructor;
import org.example.models.Teacher;
import org.example.service.TeacherService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/teachers")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherService teacherService;

    // CREATE - создание преподавателя (JSON body)
    @PostMapping
    public ResponseEntity<Teacher> createTeacher(@RequestBody Teacher teacher) {
        Teacher created = teacherService.createTeacher(teacher);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // READ - получить всех преподавателей
    @GetMapping
    public ResponseEntity<List<Teacher>> getAllTeachers() {
        List<Teacher> teachers = teacherService.getAllTeachers();
        return ResponseEntity.ok(teachers);
    }

    // READ - получить преподавателя по ID
    @GetMapping("/{id}")
    public ResponseEntity<Teacher> getTeacherById(@PathVariable UUID id) {
        Teacher teacher = teacherService.getTeacherById(id);
        return ResponseEntity.ok(teacher);
    }

    // READ - получить информацию о преподавателе (Фамилия И.О.)
    @GetMapping("/{id}/info")
    public ResponseEntity<String> getTeacherInfo(@PathVariable UUID id) {
        String info = teacherService.getTeacherInfo(id);
        return ResponseEntity.ok(info);
    }

    // READ - получить возраст преподавателя
    @GetMapping("/{id}/age")
    public ResponseEntity<Integer> getTeacherAge(@PathVariable UUID id) {
        int age = teacherService.getTeacherAge(id);
        return ResponseEntity.ok(age);
    }

    // READ - получить зарплату
    @GetMapping("/{id}/salary")
    public ResponseEntity<Double> getTeacherSalary(@PathVariable UUID id) {
        double salary = teacherService.getTeacherSalary(id);
        return ResponseEntity.ok(salary);
    }

    // READ - получить роль
    @GetMapping("/{id}/role")
    public ResponseEntity<String> getTeacherRole(@PathVariable UUID id) {
        String role = teacherService.getTeacherRole(id);
        return ResponseEntity.ok(role);
    }

    // READ - получить должность
    @GetMapping("/{id}/status")
    public ResponseEntity<String> getTeacherStatus(@PathVariable UUID id) {
        String status = teacherService.getTeacherStatus(id);
        return ResponseEntity.ok(status);
    }

    // READ - получить стаж
    @GetMapping("/{id}/experience")
    public ResponseEntity<Integer> getTeacherExperience(@PathVariable UUID id) {
        int experience = teacherService.getTeacherExperience(id);
        return ResponseEntity.ok(experience);
    }

    // UPDATE - обновить преподавателя
    @PutMapping("/{id}")
    public ResponseEntity<Teacher> updateTeacher(@PathVariable UUID id, @RequestBody Teacher teacher) {
        Teacher updated = teacherService.updateTeacher(id, teacher);
        return ResponseEntity.ok(updated);
    }

    // UPDATE - повысить преподавателя
    @PutMapping("/{id}/promote")
    public ResponseEntity<String> promoteTeacher(@PathVariable UUID id) {
        String result = teacherService.promoteTeacher(id);
        return ResponseEntity.ok(result);
    }

    // UPDATE - добавить год стажа
    @PutMapping("/{id}/add-experience")
    public ResponseEntity<String> addYearOfExperience(@PathVariable UUID id) {
        String result = teacherService.addYearOfExperience(id);
        return ResponseEntity.ok(result);
    }

    // READ - получить связанные таблицы (группы, которые курирует, и студенты в них)
    @GetMapping("/{id}/related")
    public ResponseEntity<Map<String, Object>> getTeacherRelated(@PathVariable UUID id) {
        Map<String, Object> result = teacherService.getTeacherRelated(id);
        return ResponseEntity.ok(result);
    }

    // DELETE - удалить преподавателя
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeacher(@PathVariable UUID id) {
        teacherService.deleteTeacher(id);
        return ResponseEntity.noContent().build();
    }
}