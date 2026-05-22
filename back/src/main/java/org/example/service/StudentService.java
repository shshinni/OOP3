package org.example.service;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.example.models.Group;
import org.example.models.Student;
import org.example.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor
@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;

    // CREATE - создание студента
    @Transactional
    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    // CREATE - создание студента с параметрами
    @Transactional
    public Student createStudent(String surname, String name, String lastname, int year,
                                 int course, int grade, int studno) {
        Student student = new Student(surname, name, lastname, year, course, grade, studno);
        return studentRepository.save(student);
    }

    // READ - получение всех студентов
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // READ - получение студента по ID
    public Student getStudentById(UUID id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Студент с ID " + id + " не найден"));
    }

    // UPDATE - обновление студента
    @Transactional
    public Student updateStudent(UUID id, Student updatedStudent) {
        Student existingStudent = getStudentById(id);

        existingStudent.set(
                updatedStudent.getSurname(),
                updatedStudent.getName(),
                updatedStudent.getLastname(),
                updatedStudent.getYear(),
                updatedStudent.getCourse(),
                updatedStudent.getGrade()
        );

        existingStudent.setStudno(updatedStudent.getStudno());

        if (updatedStudent.getGroup() != null) {
            existingStudent.setGroup(updatedStudent.getGroup());
        }

        return studentRepository.save(existingStudent);
    }

    // DELETE - удаление студента
    @Transactional
    public void deleteStudent(UUID id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Студент не найден"));

        if (student.getGroup() != null) {

            Group group = student.getGroup();

            group.getStudents().remove(student);

            student.setGroup(null);
        }

        studentRepository.delete(student);
    }

    // Перевод на следующий курс
    @Transactional
    public String transferToNextCourse(UUID id) {
        Student student = getStudentById(id);
        String result = student.nextCourse();
        studentRepository.save(student);
        return result;
    }

    // Отправить в академический отпуск
    @Transactional
    public String goToAcademicLeave(UUID id) {
        Student student = getStudentById(id);
        String result = student.goAcademicLeave();
        studentRepository.save(student);
        return result;
    }

    // Установить номер студенческого
    @Transactional
    public String setStudentNumber(UUID id, int studno) {
        Student student = getStudentById(id);
        String result = student.outStudno(studno);
        studentRepository.save(student);
        return result;
    }

    // Получить информацию о студенте (Фамилия И.О.)
    public String getStudentInfo(UUID id) {
        Student student = getStudentById(id);
        return student.out();
    }

    // Получить возраст студента
    public int getStudentAge(UUID id) {
        Student student = getStudentById(id);
        return student.age();
    }

    // Получить стипендию студента
    public double getStudentSalary(UUID id) {
        Student student = getStudentById(id);
        return student.salary();
    }

    // Получить роль студента
    public String getStudentRole(UUID id) {
        Student student = getStudentById(id);
        return student.printRole();
    }

}