package org.example.controller;

import lombok.RequiredArgsConstructor;
import org.example.models.Group;
import org.example.models.Student;
import org.example.models.Teacher;
import org.example.service.GroupService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/groups")
@RequiredArgsConstructor
public class GroupController {

    private final GroupService groupService;

    // CREATE - создание группы (JSON body)
    @PostMapping
    public ResponseEntity<Group> createGroup(@RequestBody Group group) {
        Group created = groupService.createGroup(group);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // READ - получить все группы
    @GetMapping
    public ResponseEntity<List<Group>> getAllGroups() {
        List<Group> groups = groupService.getAllGroups();
        return ResponseEntity.ok(groups);
    }

    // READ - получить группу по ID
    @GetMapping("/{id}")
    public ResponseEntity<Group> getGroupById(@PathVariable UUID id) {
        Group group = groupService.getGroupById(id);
        return ResponseEntity.ok(group);
    }

    // UPDATE - обновить группу
    @PutMapping("/{id}")
    public ResponseEntity<Group> updateGroup(@PathVariable UUID id, @RequestBody Group group) {
        Group updated = groupService.updateGroup(id, group);
        return ResponseEntity.ok(updated);
    }

    // UPDATE - назначить куратора
    @PutMapping("/{id}/assign-teacher")
    public ResponseEntity<Group> assignTeacher(@PathVariable UUID id, @RequestParam UUID teacherId) {
        Group updated = groupService.assignTeacher(id, teacherId);
        return ResponseEntity.ok(updated);
    }

    // UPDATE - удалить куратора
    @DeleteMapping("/{id}/remove-teacher")
    public ResponseEntity<Group> removeTeacher(@PathVariable UUID id) {
        Group updated = groupService.removeTeacher(id);
        return ResponseEntity.ok(updated);
    }

    // DELETE - удалить группу
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGroup(@PathVariable UUID id) {
        groupService.deleteGroup(id);
        return ResponseEntity.noContent().build();
    }
}