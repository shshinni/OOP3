const API_URL = 'http://localhost:8080/api';

const api = {
    // ============================================================
    //  STUDENTS
    // ============================================================

    async getAllStudents() {
        const response = await fetch(`${API_URL}/students`);
        if (!response.ok) throw new Error('Ошибка загрузки студентов');
        return response.json();
    },

    async getStudentById(id) {
        const response = await fetch(`${API_URL}/students/${id}`);
        if (!response.ok) throw new Error('Студент не найден');
        return response.json();
    },

    async getStudentInfo(id) {
        const response = await fetch(`${API_URL}/students/${id}/info`);
        if (!response.ok) throw new Error('Ошибка получения информации');
        return response.text();
    },

    async getStudentAge(id) {
        const response = await fetch(`${API_URL}/students/${id}/age`);
        if (!response.ok) throw new Error('Ошибка получения возраста');
        return response.json();
    },

    async getStudentSalary(id) {
        const response = await fetch(`${API_URL}/students/${id}/salary`);
        if (!response.ok) throw new Error('Ошибка получения стипендии');
        return response.json();
    },

    async getStudentRole(id) {
        const response = await fetch(`${API_URL}/students/${id}/role`);
        if (!response.ok) throw new Error('Ошибка получения роли');
        return response.text();
    },

    async createStudent(studentData) {
        const response = await fetch(`${API_URL}/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        if (!response.ok) throw new Error('Ошибка создания студента');
        return response.json();
    },

    // Создание студента через параметризованный конструктор (query params)
    async createStudentAuto(params) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${API_URL}/students/auto?${query}`, {
            method: 'POST'
        });
        if (!response.ok) throw new Error('Ошибка создания студента');
        return response.json();
    },

    async updateStudent(id, studentData) {
        const response = await fetch(`${API_URL}/students/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        if (!response.ok) throw new Error('Ошибка обновления студента');
        return response.json();
    },

    async deleteStudent(id) {
        const response = await fetch(`${API_URL}/students/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Ошибка удаления студента');
    },

    async transferToNextCourse(id) {
        const response = await fetch(`${API_URL}/students/${id}/next-course`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка перевода');
        return response.text();
    },

    async goToAcademicLeave(id) {
        const response = await fetch(`${API_URL}/students/${id}/academic-leave`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка отправки в отпуск');
        return response.text();
    },

    async setStudentNumber(id, studno) {
        const response = await fetch(`${API_URL}/students/${id}/studno?studno=${studno}`, {
            method: 'PATCH'
        });
        if (!response.ok) throw new Error('Ошибка установки номера');
        return response.text();
    },

    // ============================================================
    //  TEACHERS
    // ============================================================

    async getAllTeachers() {
        const response = await fetch(`${API_URL}/teachers`);
        if (!response.ok) throw new Error('Ошибка загрузки преподавателей');
        return response.json();
    },

    async getTeacherById(id) {
        const response = await fetch(`${API_URL}/teachers/${id}`);
        if (!response.ok) throw new Error('Преподаватель не найден');
        return response.json();
    },

    async getTeacherInfo(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/info`);
        if (!response.ok) throw new Error('Ошибка получения информации');
        return response.text();
    },

    async getTeacherAge(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/age`);
        if (!response.ok) throw new Error('Ошибка получения возраста');
        return response.json();
    },

    async getTeacherSalary(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/salary`);
        if (!response.ok) throw new Error('Ошибка получения зарплаты');
        return response.json();
    },

    async getTeacherRole(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/role`);
        if (!response.ok) throw new Error('Ошибка получения роли');
        return response.text();
    },

    async getTeacherStatus(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/status`);
        if (!response.ok) throw new Error('Ошибка получения должности');
        return response.text();
    },

    async getTeacherExperience(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/experience`);
        if (!response.ok) throw new Error('Ошибка получения стажа');
        return response.json();
    },

    async createTeacher(teacherData) {
        const response = await fetch(`${API_URL}/teachers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(teacherData)
        });
        if (!response.ok) throw new Error('Ошибка создания преподавателя');
        return response.json();
    },

    async updateTeacher(id, teacherData) {
        const response = await fetch(`${API_URL}/teachers/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(teacherData)
        });
        if (!response.ok) throw new Error('Ошибка обновления преподавателя');
        return response.json();
    },

    async getTeacherRelated(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/related`);
        if (!response.ok) throw new Error('Ошибка загрузки связанных данных');
        return response.json();
    },

    async deleteTeacher(id) {
        const response = await fetch(`${API_URL}/teachers/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Ошибка удаления преподавателя');
    },

    async promoteTeacher(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/promote`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка повышения');
        return response.text();
    },

    async addTeacherExperience(id) {
        const response = await fetch(`${API_URL}/teachers/${id}/add-experience`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка добавления стажа');
        return response.text();
    },

    // ============================================================
    //  GROUPS
    // ============================================================

    async getAllGroups() {
        const response = await fetch(`${API_URL}/groups`);
        if (!response.ok) throw new Error('Ошибка загрузки групп');
        return response.json();
    },

    async getGroupById(id) {
        const response = await fetch(`${API_URL}/groups/${id}`);
        if (!response.ok) throw new Error('Группа не найдена');
        return response.json();
    },

    async createGroup(groupData) {
        const response = await fetch(`${API_URL}/groups`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(groupData)
        });
        if (!response.ok) throw new Error('Ошибка создания группы');
        return response.json();
    },

    async updateGroup(id, groupData) {
        const response = await fetch(`${API_URL}/groups/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(groupData)
        });
        if (!response.ok) throw new Error('Ошибка обновления группы');
        return response.json();
    },

    async assignTeacher(groupId, teacherId) {
        const response = await fetch(`${API_URL}/groups/${groupId}/assign-teacher?teacherId=${teacherId}`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Ошибка назначения куратора');
        return response.json();
    },

    async removeTeacher(groupId) {
        const response = await fetch(`${API_URL}/groups/${groupId}/remove-teacher`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Ошибка удаления куратора');
        return response.json();
    },

    async deleteGroup(id) {
        const response = await fetch(`${API_URL}/groups/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Ошибка удаления группы');
    }
};
