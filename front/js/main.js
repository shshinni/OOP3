// ================================================================
//  ГЛОБАЛЬНЫЕ СОСТОЯНИЯ (вынесены в window для доступа из других JS)
// ================================================================
window.selectedRowId = null;
window.selectedRowType = null;
window.selectedGroupId = null;

// Обновление выбранного элемента (из students.js / teachers.js)
window.updateSelection = function (id, type) {
    window.selectedRowId = id;
    window.selectedRowType = type;
};

// ================================================================
//  ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК
// ================================================================
function switchTab(tab, event) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-button').forEach(el => el.classList.remove('active'));

    if (tab === 'students') {
        document.getElementById('studentsTab').classList.add('active');
        loadStudents();
    } else if (tab === 'teachers') {
        document.getElementById('teachersTab').classList.add('active');
        loadTeachers();
    } else if (tab === 'groups') {
        document.getElementById('groupsTab').classList.add('active');
        loadGroups();
    } else if (tab === 'list') {
        document.getElementById('listTab').classList.add('active');
    }

    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// ================================================================
//  ЗАГРУЗКА ВСЕХ ДАННЫХ
// ================================================================
async function loadAllData() {
    await Promise.all([
        typeof loadStudents === 'function' ? loadStudents() : Promise.resolve(),
        typeof loadTeachers === 'function' ? loadTeachers() : Promise.resolve(),
        typeof loadGroups === 'function' ? loadGroups() : Promise.resolve()
    ]);
}

// ================================================================
//  ПАНЕЛЬ ДОБАВЛЕНИЯ (студент / преподаватель)
// ================================================================
function showAddPanel(type) {
    document.getElementById('addPanel').style.display = 'block';
    document.getElementById('addEntityType').value = type;

    if (type === 'student' || type === 'Student') {
        document.getElementById('addStudentFields').style.display = 'block';
        document.getElementById('addTeacherFields').style.display = 'none';
        loadGroupsForSelect('addGroupId');
    } else if (type === 'teacher' || type === 'Teacher') {
        document.getElementById('addStudentFields').style.display = 'none';
        document.getElementById('addTeacherFields').style.display = 'block';
    }
}

function hideAddPanel() {
    document.getElementById('addPanel').style.display = 'none';
}

// ================================================================
//  СОЗДАНИЕ (студент / преподаватель)
// ================================================================
async function addCharacter() {
    const type = document.getElementById('addEntityType').value;

    try {
        if (type === 'student' || type === 'Student') {
            const data = studentOps.getAddData();
            const groupId = document.getElementById('addGroupId')?.value;
            if (groupId) data.group = { id: groupId };

            await api.createStudent(data);
            alert('Студент добавлен');

            // Очистка формы
            ['addSurname', 'addName', 'addLastname', 'addYear', 'addCourse', 'addGrade', 'addStudno']
                .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });

        } else if (type === 'teacher' || type === 'Teacher') {
            const data = teacherOps.getAddData();
            await api.createTeacher(data);
            alert('Преподаватель добавлен');

            ['addTeacherSurname', 'addTeacherName', 'addTeacherLastname', 'addTeacherYear', 'addExperience']
                .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        }

        hideAddPanel();
        await loadAllData();

    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка добавления: ' + error.message);
    }
}

// ================================================================
//  ПАНЕЛЬ РЕДАКТИРОВАНИЯ
// ================================================================
function showEditPanel() {
    const id = window.selectedRowId;
    const type = window.selectedRowType;

    if (!id || !type) {
        alert('Сначала выберите запись в таблице');
        return;
    }

    document.getElementById('editId').value = id;
    document.getElementById('editType').value = type;

    if (type === 'Student') {
        studentOps.showFields(true);
        teacherOps.showFields(false);
        // Загружаем студента по ID, чтобы получить актуальные данные
        api.getStudentById(id).then(student => {
            studentOps.fillEditForm(student);
            loadGroupsForSelect('editGroupId', student.group ? student.group.id : null);
        }).catch(() => alert('Ошибка загрузки данных студента'));
    } else {
        studentOps.showFields(false);
        teacherOps.showFields(true);
        api.getTeacherById(id).then(teacher => {
            teacherOps.fillEditForm(teacher);
        }).catch(() => alert('Ошибка загрузки данных преподавателя'));
    }

    document.getElementById('editPanel').style.display = 'block';
}

function hideEditPanel() {
    document.getElementById('editPanel').style.display = 'none';
}

// ================================================================
//  ОБНОВЛЕНИЕ
// ================================================================
async function updateCharacter() {
    const id = document.getElementById('editId').value;
    const type = document.getElementById('editType').value;

    try {
        if (type === 'Student') {
            const data = studentOps.getEditData();
            await api.updateStudent(id, data);
            alert('Студент обновлён');
        } else {
            const data = teacherOps.getEditData();
            await api.updateTeacher(id, data);
            alert('Преподаватель обновлён');
        }

        hideEditPanel();
        await loadAllData();

    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка обновления: ' + error.message);
    }
}

// ================================================================
//  УДАЛЕНИЕ
// ================================================================
async function deleteSelected() {
    const id = window.selectedRowId;
    const type = window.selectedRowType;

    if (!id || !type) {
        alert('Сначала выберите запись в таблице');
        return;
    }

    if (!confirm('Вы уверены, что хотите удалить?')) return;

    try {
        if (type === 'Student') {
            await api.deleteStudent(id);
        } else {
            await api.deleteTeacher(id);
        }

        alert('Удалено');
        window.updateSelection(null, null);
        await loadAllData();

    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка удаления: ' + error.message);
    }
}

// ================================================================
//  ВСПОМОГАТЕЛЬНЫЕ
// ================================================================
async function loadGroupsForSelect(selectId, selectedGroupIdValue = null) {
    try {
        const groups = await api.getAllGroups();
        const select = document.getElementById(selectId);
        if (!select) return;

        select.innerHTML = '<option value="">Без группы</option>';
        groups.forEach(group => {
            const option = document.createElement('option');
            option.value = group.id;
            option.textContent = group.groupName;
            if (selectedGroupIdValue === group.id) option.selected = true;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Ошибка загрузки групп:', error);
    }
}

// ================================================================
//  ИНИЦИАЛИЗАЦИЯ
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
    loadAllData();
});
