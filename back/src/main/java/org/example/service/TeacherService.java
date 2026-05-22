package org.example.service;

import jakarta.persistence.EntityNotFoundException;
import org.example.models.Student;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import org.example.models.Group;
import org.example.models.Teacher;
import org.example.repository.TeacherRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@RequiredArgsConstructor
@Service
@Transactional(readOnly = true)
public class TeacherService {

    private final TeacherRepository teacherRepository;

    // CREATE - создание преподавателя
    @Transactional
    public Teacher createTeacher(Teacher teacher) {
        return teacherRepository.save(teacher);
    }

    // CREATE - создание преподавателя с параметрами
    @Transactional
    public Teacher createTeacher(String surname, String name, String lastname, int year,
                                 int experience, String status) {
        Teacher teacher = new Teacher(surname, name, lastname, year, experience, status);
        return teacherRepository.save(teacher);
    }

    // READ - получение всех преподавателей
    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }

    // READ - получение преподавателя по ID
    public Teacher getTeacherById(UUID id) {
        return teacherRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Преподаватель с ID " + id + " не найден"));
    }

    // UPDATE - обновление преподавателя
    @Transactional
    public Teacher updateTeacher(UUID id, Teacher updatedTeacher) {
        Teacher existingTeacher = getTeacherById(id);

        existingTeacher.set(
                updatedTeacher.getSurname(),
                updatedTeacher.getName(),
                updatedTeacher.getLastname(),
                updatedTeacher.getYear(),
                updatedTeacher.getExperience(),
                updatedTeacher.getStatus()
        );

        if (updatedTeacher.getGroups() != null) {
            existingTeacher.setGroups(updatedTeacher.getGroups());
        }

        return teacherRepository.save(existingTeacher);
    }

    // DELETE - удаление преподавателя
    @Transactional
    public void deleteTeacher(UUID id) {
        Teacher teacher = getTeacherById(id);

        // Отвязать преподавателя от всех групп, которые он курирует
        for (Group group : teacher.getGroups()) {
            group.setTeacher(null);
        }

        teacherRepository.delete(teacher);
    }

    // Повышение преподавателя
    @Transactional
    public String promoteTeacher(UUID id) {
        Teacher teacher = getTeacherById(id);
        String result = teacher.promote();
        teacherRepository.save(teacher);
        return result;
    }

    // Добавление года стажа
    @Transactional
    public String addYearOfExperience(UUID id) {
        Teacher teacher = getTeacherById(id);
        String result = teacher.addYearOfExperience();
        teacherRepository.save(teacher);
        return result;
    }

    // Показать должность
    public String getTeacherStatus(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.showStatus();
    }

    // Получить информацию о преподавателе (Фамилия И.О.)
    public String getTeacherInfo(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.out();
    }

    // Получить возраст преподавателя
    public int getTeacherAge(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.age();
    }

    // Получить зарплату преподавателя
    public double getTeacherSalary(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.salary();
    }

    // Получить роль преподавателя
    public String getTeacherRole(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.printRole();
    }

    // Получить стаж преподавателя
    public int getTeacherExperience(UUID id) {
        Teacher teacher = getTeacherById(id);
        return teacher.getExperience();
    }

    // Получить связанные таблицы (группы и студенты) для преподавателя
    public Map<String, Object> getTeacherRelated(UUID id) {
        Teacher teacher = getTeacherById(id);

        // Информация о преподавателе
        Map<String, Object> teacherData = new LinkedHashMap<>();
        teacherData.put("id", teacher.getId());
        teacherData.put("surname", teacher.getSurname());
        teacherData.put("name", teacher.getName());
        teacherData.put("lastname", teacher.getLastname());
        teacherData.put("year", teacher.getYear());
        teacherData.put("status", teacher.getStatus());
        teacherData.put("experience", teacher.getExperience());

        // Группы, которые курирует преподаватель
        List<Map<String, Object>> groupsData = new ArrayList<>();
        for (Group group : teacher.getGroups()) {
            Map<String, Object> groupData = new LinkedHashMap<>();
            groupData.put("id", group.getId());
            groupData.put("groupName", group.getGroupName());

            // Студенты в группе
            List<Map<String, Object>> studentsData = new ArrayList<>();
            for (Student student : group.getStudents()) {
                Map<String, Object> studentData = new LinkedHashMap<>();
                studentData.put("id", student.getId());
                studentData.put("surname", student.getSurname());
                studentData.put("name", student.getName());
                studentData.put("lastname", student.getLastname());
                studentData.put("year", student.getYear());
                studentData.put("course", student.getCourse());
                studentData.put("grade", student.getGrade());
                studentData.put("studno", student.getStudno());
                studentsData.add(studentData);
            }
            groupData.put("students", studentsData);
            groupsData.add(groupData);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("teacher", teacherData);
        result.put("groups", groupsData);
        return result;
    }
}