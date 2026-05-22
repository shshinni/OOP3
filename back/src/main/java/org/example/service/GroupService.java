package org.example.service;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import org.example.models.Group;
import org.example.models.Student;
import org.example.models.Teacher;
import org.example.repository.GroupRepository;
import org.example.repository.StudentRepository;
import org.example.repository.TeacherRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor
@Service
@Transactional(readOnly = true)
public class GroupService {

    private final GroupRepository groupRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;

    // CREATE - создание группы
    @Transactional
    public Group createGroup(Group group) {
        if (group.getTeacher() != null && group.getTeacher().getId() != null) {
            Teacher teacher = teacherRepository.findById(group.getTeacher().getId())
                    .orElseThrow(() -> new RuntimeException("Преподаватель с ID " + group.getTeacher().getId() + " не найден"));
            group.setTeacher(teacher);
        } else {
            group.setTeacher(null);
        }
        return groupRepository.save(group);
    }

    // READ - получение всех групп
    public List<Group> getAllGroups() {
        return groupRepository.findAll();
    }

    // READ - получение группы по ID
    public Group getGroupById(UUID id) {
        return groupRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Группа с ID " + id + " не найдена"));
    }

    // UPDATE - обновление группы
    @Transactional
    public Group updateGroup(UUID id, Group updatedGroup) {
        Group existingGroup = getGroupById(id);

        if (updatedGroup.getGroupName() != null) {
            existingGroup.setGroupName(updatedGroup.getGroupName());
        }

        if (updatedGroup.getTeacher() != null && updatedGroup.getTeacher().getId() != null) {
            Teacher teacher = teacherRepository.findById(updatedGroup.getTeacher().getId())
                    .orElseThrow(() -> new RuntimeException("Преподаватель с ID " + updatedGroup.getTeacher().getId() + " не найден"));
            existingGroup.setTeacher(teacher);
        } else {
            existingGroup.setTeacher(null);
        }

        return groupRepository.save(existingGroup);
    }

    // UPDATE - назначение куратора группы
    @Transactional
    public Group assignTeacher(UUID groupId, UUID teacherId) {

        Group group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Группа не найдена"));

        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Преподаватель не найден"));

        group.setTeacher(teacher);

        groupRepository.save(group);

        return group;
    }

    // UPDATE - удаление куратора группы
    @Transactional
    public Group removeTeacher(UUID groupId) {

        Group group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Группа не найдена"));

        group.setTeacher(null);

        return groupRepository.save(group);
    }

    // DELETE - удаление группы
    @Transactional
    public void deleteGroup(UUID id) {

        Group group = groupRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Группа не найдена"));

        // отвязать студентов
        for (Student student : group.getStudents()) {

            student.setGroup(null);
        }

        group.getStudents().clear();

        // отвязать преподавателя
        group.setTeacher(null);

        groupRepository.delete(group);
    }
}