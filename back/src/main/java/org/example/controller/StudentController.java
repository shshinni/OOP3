package org.example.controller;

import lombok.RequiredArgsConstructor;
import org.example.models.Student;
import org.example.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    // CREATE - создание студента (JSON body, через no-arg конструктор + setters)
    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        Student created = studentService.createStudent(student);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // CREATE - создание студента (через параметризованный конструктор Student(String,String,String,int,int,int,int))
    @PostMapping("/auto")
    public ResponseEntity<Student> createStudentAuto(
            @RequestParam String surname,
            @RequestParam String name,
            @RequestParam String lastname,
            @RequestParam int year,
            @RequestParam int course,
            @RequestParam int grade,
            @RequestParam int studno) {
        Student created = studentService.createStudent(surname, name, lastname, year, course, grade, studno);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // READ - получить всех студентов
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    // READ - получить студента по ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable UUID id) {
        Student student = studentService.getStudentById(id);
        return ResponseEntity.ok(student);
    }

    // READ - получить информацию о студенте (Фамилия И.О.)
    @GetMapping("/{id}/info")
    public ResponseEntity<String> getStudentInfo(@PathVariable UUID id) {
        String info = studentService.getStudentInfo(id);
        return ResponseEntity.ok(info);
    }

    // READ - получить возраст студента
    @GetMapping("/{id}/age")
    public ResponseEntity<Integer> getStudentAge(@PathVariable UUID id) {
        int age = studentService.getStudentAge(id);
        return ResponseEntity.ok(age);
    }

    // READ - получить стипендию
    @GetMapping("/{id}/salary")
    public ResponseEntity<Double> getStudentSalary(@PathVariable UUID id) {
        double salary = studentService.getStudentSalary(id);
        return ResponseEntity.ok(salary);
    }

    // READ - получить роль
    @GetMapping("/{id}/role")
    public ResponseEntity<String> getStudentRole(@PathVariable UUID id) {
        String role = studentService.getStudentRole(id);
        return ResponseEntity.ok(role);
    }

    // UPDATE - обновить студента
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable UUID id, @RequestBody Student student) {
        Student updated = studentService.updateStudent(id, student);
        return ResponseEntity.ok(updated);
    }

    // UPDATE - перевод на следующий курс
    @PutMapping("/{id}/next-course")
    public ResponseEntity<String> transferToNextCourse(@PathVariable UUID id) {
        String result = studentService.transferToNextCourse(id);
        return ResponseEntity.ok(result);
    }

    // UPDATE - отправить в академический отпуск
    @PutMapping("/{id}/academic-leave")
    public ResponseEntity<String> goToAcademicLeave(@PathVariable UUID id) {
        String result = studentService.goToAcademicLeave(id);
        return ResponseEntity.ok(result);
    }

    // UPDATE - установить номер студенческого
    @PatchMapping("/{id}/studno")
    public ResponseEntity<String> setStudentNumber(@PathVariable UUID id, @RequestParam int studno) {
        String result = studentService.setStudentNumber(id, studno);
        return ResponseEntity.ok(result);
    }

    // DELETE - удалить студента
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable UUID id) {
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }
}