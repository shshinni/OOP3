// Объект для работы с преподавателями
const teacherOps = {
    prepareForTable(teacher) {
        let statusName = '';
        switch (teacher.status) {
            case 'assistant': statusName = 'Ассистент'; break;
            case 'docent': statusName = 'Доцент'; break;
            case 'professor': statusName = 'Профессор'; break;
            default: statusName = teacher.status;
        }

        return {
            id: teacher.id,
            type: 'Teacher',
            fullName: `${teacher.surname} ${teacher.name} ${teacher.lastname}`,
            year: teacher.year,
            age: 2026 - teacher.year,
            status: teacher.status,
            statusName: statusName,
            experience: teacher.experience
        };
    },

    getAddData() {
        return {
            surname: document.getElementById('addTeacherSurname').value,
            name: document.getElementById('addTeacherName').value,
            lastname: document.getElementById('addTeacherLastname').value,
            year: parseInt(document.getElementById('addTeacherYear').value) || 1980,
            experience: parseInt(document.getElementById('addExperience').value) || 5,
            status: document.getElementById('addStatus').value
        };
    },

    getEditData() {
        return {
            surname: document.getElementById('editTeacherSurname').value,
            name: document.getElementById('editTeacherName').value,
            lastname: document.getElementById('editTeacherLastname').value,
            year: parseInt(document.getElementById('editTeacherYear').value) || 1980,
            experience: parseInt(document.getElementById('editExperience').value) || 5,
            status: document.getElementById('editStatus').value
        };
    },

    fillEditForm(teacher) {
        document.getElementById('editTeacherSurname').value = teacher.surname || '';
        document.getElementById('editTeacherName').value = teacher.name || '';
        document.getElementById('editTeacherLastname').value = teacher.lastname || '';
        document.getElementById('editTeacherYear').value = teacher.year || '';
        document.getElementById('editExperience').value = teacher.experience || '';
        document.getElementById('editStatus').value = teacher.status || 'assistant';
    },

    getAutoData() {
        const surnames = ['Смирнов', 'Иванов', 'Кузнецов', 'Попов', 'Соколов'];
        const names = ['Александр', 'Владимир', 'Сергей', 'Андрей', 'Михаил'];
        const statuses = ['assistant', 'docent', 'professor'];

        return {
            surname: surnames[Math.floor(Math.random() * surnames.length)],
            name: names[Math.floor(Math.random() * names.length)],
            lastname: `${names[Math.floor(Math.random() * names.length)]}ович`,
            year: 1970 + Math.floor(Math.random() * 20),
            experience: Math.floor(Math.random() * 25) + 1,
            status: statuses[Math.floor(Math.random() * statuses.length)]
        };
    },

    showFields(show) {
        const editFields = document.getElementById('editTeacherFields');
        const addFields = document.getElementById('addTeacherFields');
        if (editFields) editFields.style.display = show ? 'block' : 'none';
        if (addFields) addFields.style.display = show ? 'block' : 'none';
    }
};

// Кеш зарплат, чтобы не дёргать сервер при каждом рендере
const salaryCache = {};

// Загрузка преподавателей
async function loadTeachers() {
    try {
        const teachers = await api.getAllTeachers();
        const tbody = document.getElementById('teachersTableBody');
        const selectedId = window.selectedRowType === 'Teacher' ? window.selectedRowId : null;

        if (!teachers || teachers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8">Нет преподавателей</td></tr>';
            return;
        }

        tbody.innerHTML = teachers.map(teacher => {
            const p = teacherOps.prepareForTable(teacher);
            const isSelected = selectedId === teacher.id;
            return `
                <tr onclick="selectTeacher('${teacher.id}')"
                    style="cursor:pointer"
                    class="${isSelected ? 'selected' : ''}">
                    <td>
                        <input type="radio"
                               name="selectedTeacher"
                               value="${teacher.id}"
                               onclick="event.stopPropagation(); selectTeacher('${teacher.id}')"
                               ${isSelected ? 'checked' : ''}>
                    </td>
                    <td>${p.fullName}</td>
                    <td>${teacher.year}</td>
                    <td>${p.age}</td>
                    <td>${p.statusName}</td>
                    <td>${teacher.experience} лет</td>
                    <td class="salary-cell" data-teacher-id="${teacher.id}">
                        <span class="salary-placeholder">...</span>
                    </td>
                    <td>
                        <button class="primary small" onclick="event.stopPropagation(); doPromoteTeacher('${teacher.id}')">⬆️ Повысить</button>
                        <button class="primary small" onclick="event.stopPropagation(); doAddExperience('${teacher.id}')">📈 +1 год</button>
                        <button class="primary small" onclick="event.stopPropagation(); doShowTeacherInfo('${teacher.id}')">ℹ️ Инфо</button>
                    </td>
                </tr>
            `;
        }).join('');

        // Загружаем зарплаты асинхронно (не блокируя рендер таблицы)
        loadSalariesAsync(teachers);

    } catch (error) {
        console.error('Ошибка загрузки преподавателей:', error);
        document.getElementById('teachersTableBody').innerHTML = '<tr><td colspan="8">Ошибка загрузки</td></tr>';
    }
}

// Асинхронная загрузка зарплат
async function loadSalariesAsync(teachers) {
    const salaryPromises = teachers.map(async (teacher) => {
        try {
            const salary = await api.getTeacherSalary(teacher.id);
            salaryCache[teacher.id] = salary;
            const cell = document.querySelector(`.salary-cell[data-teacher-id="${teacher.id}"] .salary-placeholder`);
            if (cell) {
                cell.textContent = `${salary.toLocaleString()} ₽`;
                cell.style.fontWeight = 'bold';
            }
        } catch {
            const cell = document.querySelector(`.salary-cell[data-teacher-id="${teacher.id}"] .salary-placeholder`);
            if (cell) cell.textContent = '—';
        }
    });

    await Promise.all(salaryPromises);
}

// Выбор преподавателя
function selectTeacher(id) {
    if (typeof window.updateSelection === 'function') {
        window.updateSelection(id, 'Teacher');
    }
    loadTeachers();
}

// Повышение
async function doPromoteTeacher(id) {
    if (!id) return;
    try {
        const result = await api.promoteTeacher(id);
        alert(result);
        await Promise.all([
            loadTeachers(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка повышения: ' + error.message);
    }
}

// Добавление стажа
async function doAddExperience(id) {
    if (!id) return;
    try {
        const result = await api.addTeacherExperience(id);
        alert(result);
        await Promise.all([
            loadTeachers(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка добавления стажа: ' + error.message);
    }
}

// Информация о преподавателе
async function doShowTeacherInfo(id) {
    if (!id) return;
    try {
        const [info, age, role, status, experience, salary] = await Promise.all([
            api.getTeacherInfo(id),
            api.getTeacherAge(id),
            api.getTeacherRole(id),
            api.getTeacherStatus(id),
            api.getTeacherExperience(id),
            api.getTeacherSalary(id)
        ]);
        alert(`Информация о преподавателе:\n${info}\nВозраст: ${age}\nРоль: ${role}\n${status}\nСтаж: ${experience} лет\nЗарплата: ${salary.toLocaleString()} ₽`);
    } catch (error) {
        alert('Ошибка получения информации: ' + error.message);
    }
}

// Автодобавление преподавателя
async function autoAddTeacher() {
    try {
        const data = teacherOps.getAutoData();
        await api.createTeacher(data);
        alert('Преподаватель добавлен');
        await Promise.all([
            loadTeachers(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve(),
            typeof loadGroups === 'function' ? loadGroups() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка добавления преподавателя: ' + error.message);
    }
}
