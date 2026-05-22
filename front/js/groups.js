// Загрузка групп
async function loadGroups() {
    try {
        const groups = await api.getAllGroups();
        const tbody = document.getElementById('groupsTableBody');
        const selectedId = window.selectedGroupId;

        if (!groups || groups.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3">Нет групп</td></tr>';
            return;
        }

        tbody.innerHTML = groups.map(group => {
            let teacherName = 'Не назначен';
            if (group.teacher && group.teacher.surname) {
                const t = group.teacher;
                teacherName = `${t.surname} ${t.name ? t.name.charAt(0) + '.' : ''} ${t.lastname ? t.lastname.charAt(0) + '.' : ''}`;
            }

            const isSelected = selectedId === group.id;

            return `
                <tr onclick="selectGroup('${group.id}')"
                    style="cursor:pointer"
                    class="${isSelected ? 'selected' : ''}">
                    <td>
                        <input type="radio"
                               name="selectedGroup"
                               value="${group.id}"
                               onclick="event.stopPropagation(); selectGroup('${group.id}')"
                               ${isSelected ? 'checked' : ''}>
                    </td>
                    <td>${group.groupName || 'Без названия'}</td>
                    <td>${teacherName}</td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Ошибка загрузки групп:', error);
        document.getElementById('groupsTableBody').innerHTML = '<tr><td colspan="3">Ошибка загрузки</td></tr>';
    }
}

function selectGroup(id) {
    window.selectedGroupId = id;
    loadGroups();
}

// ===== CREATE =====

function showAddGroupPanel() {
    loadAllTeachersForSelect('groupTeacherId');
    document.getElementById('addGroupPanel').style.display = 'block';
}

function hideAddGroupPanel() {
    document.getElementById('addGroupPanel').style.display = 'none';
    document.getElementById('groupName').value = '';
}

async function createGroup() {
    const groupName = document.getElementById('groupName').value.trim();
    const teacherId = document.getElementById('groupTeacherId').value;

    if (!groupName) {
        alert('Введите название группы');
        return;
    }

    try {
        // Сначала создаём группу без куратора (чтобы избежать 400 при десериализации)
        const group = await api.createGroup({ groupName });

        // Если выбран куратор — назначаем отдельным запросом
        if (teacherId) {
            await api.assignTeacher(group.id, teacherId);
        }

        alert('Группа создана');
        hideAddGroupPanel();
        await Promise.all([
            loadGroups(),
            typeof loadStudents === 'function' ? loadStudents() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка создания группы: ' + error.message);
    }
}

// ===== EDIT =====

async function showEditGroupPanel() {
    if (!window.selectedGroupId) {
        alert('Выберите группу');
        return;
    }

    try {
        const group = await api.getGroupById(window.selectedGroupId);

        await loadAllTeachersForSelect('editGroupTeacherId');

        document.getElementById('editGroupId').value = group.id;
        document.getElementById('editGroupName').value = group.groupName || '';

        const teacherSelect = document.getElementById('editGroupTeacherId');
        if (group.teacher && group.teacher.id && teacherSelect) {
            teacherSelect.value = group.teacher.id;
        } else if (teacherSelect) {
            teacherSelect.value = '';
        }

        document.getElementById('editGroupPanel').style.display = 'block';
    } catch (error) {
        console.error('Ошибка загрузки группы:', error);
        alert('Ошибка загрузки группы');
    }
}



function hideEditGroupPanel() {
    document.getElementById('editGroupPanel').style.display = 'none';
    document.getElementById('editGroupName').value = '';
}

async function updateGroup() {
    // Берём id из скрытого поля, с fallback на глобальное состояние
    let id = document.getElementById('editGroupId').value;
    if (!id || id === 'null' || id === 'undefined') {
        id = window.selectedGroupId;
    }
    if (!id || id === 'null' || id === 'undefined') {
        alert('Ошибка: не выбрана группа');
        return;
    }

    const groupName = document.getElementById('editGroupName').value.trim();
    const teacherId = document.getElementById('editGroupTeacherId').value;

    try {
        // Обновляем название группы (без teacher в теле — чтобы избежать 400)
        if (groupName) {
            await api.updateGroup(id, { groupName });
        }

        // Назначаем/удаляем куратора отдельным запросом
        if (teacherId) {
            await api.assignTeacher(id, teacherId);
        } else {
            // Если куратор не выбран — явно снимаем (если был назначен ранее)
            await api.removeTeacher(id);
        }

        alert('Группа обновлена');
        hideEditGroupPanel();
        await loadGroups();
    } catch (error) {
        alert('Ошибка обновления: ' + error.message);
    }
}

// ===== DELETE =====

async function deleteSelectedGroup() {
    if (!window.selectedGroupId) {
        alert('Выберите группу');
        return;
    }

    if (!confirm('Удалить группу?')) return;

    try {
        await api.deleteGroup(window.selectedGroupId);
        alert('Группа удалена');
        window.selectedGroupId = null;
        await Promise.all([
            loadGroups(),
            typeof loadStudents === 'function' ? loadStudents() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка удаления: ' + error.message);
    }
}

// ===== HELPER: SELECT DROPDOWNS =====

async function loadAllTeachersForSelect(selectId) {
    try {
        const teachers = await api.getAllTeachers();
        const select = document.getElementById(selectId);
        if (!select) return;

        select.innerHTML = '<option value="">Без куратора</option>';

        if (teachers && teachers.length > 0) {
            teachers.forEach(teacher => {
                if (teacher && teacher.id) {
                    const option = document.createElement('option');
                    option.value = teacher.id;
                    option.textContent = `${teacher.surname || ''} ${teacher.name || ''} ${teacher.lastname || ''}`;
                    select.appendChild(option);
                }
            });
        }
    } catch (error) {
        console.error('Ошибка загрузки преподавателей:', error);
    }
}


