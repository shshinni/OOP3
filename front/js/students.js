// Объект для работы со студентами (подготовка данных для таблицы)
const studentOps = {
    prepareForTable(student) {
        const groupName = student.group ? student.group.groupName : 'Без группы';
        let gradeText = '';
        if (student.grade === 5) gradeText = 'Отлично';
        else if (student.grade === 4) gradeText = 'Хорошо';
        else if (student.grade === 3) gradeText = 'Удовлетворительно';
        else if (student.grade === 0) gradeText = 'В академе';
        else gradeText = `${student.grade}`;

        return {
            id: student.id,
            type: 'Student',
            fullName: `${student.surname} ${student.name} ${student.lastname}`,
            year: student.year,
            age: 2026 - student.year,
            course: student.course,
            grade: student.grade,
            gradeText: gradeText,
            groupName: groupName,
            group: student.group
        };
    },

    getAddData() {
        return {
            surname: document.getElementById('addSurname')?.value || '',
            name: document.getElementById('addName')?.value || '',
            lastname: document.getElementById('addLastname')?.value || '',
            year: parseInt(document.getElementById('addYear')?.value) || 2000,
            course: parseInt(document.getElementById('addCourse')?.value) || 1,
            grade: parseInt(document.getElementById('addGrade')?.value) || 3,
            studno: parseInt(document.getElementById('addStudno')?.value) || 10000
        };
    },

    getEditData() {
        const groupId = document.getElementById('editGroupId')?.value;
        return {
            surname: document.getElementById('editSurname')?.value || '',
            name: document.getElementById('editName')?.value || '',
            lastname: document.getElementById('editLastname')?.value || '',
            year: parseInt(document.getElementById('editYear')?.value) || 2000,
            course: parseInt(document.getElementById('editCourse')?.value) || 1,
            grade: parseInt(document.getElementById('editGrade')?.value) || 3,
            studno: parseInt(document.getElementById('editStudno')?.value) || 10000,
            group: groupId ? { id: groupId } : null
        };
    },

    fillEditForm(student) {
        document.getElementById('editSurname').value = student.surname || '';
        document.getElementById('editName').value = student.name || '';
        document.getElementById('editLastname').value = student.lastname || '';
        document.getElementById('editYear').value = student.year || '';
        document.getElementById('editCourse').value = student.course || '';
        document.getElementById('editGrade').value = student.grade || '';
        document.getElementById('editStudno').value = student.studno || '';

        if (student.group && document.getElementById('editGroupId')) {
            document.getElementById('editGroupId').value = student.group.id || '';
        }
    },

    getAutoData() {
        const names = ['Иван', 'Петр', 'Сидор', 'Алексей', 'Дмитрий'];
        const surnames = ['Иванов', 'Петров', 'Сидоров', 'Алексеев', 'Дмитриев'];
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomSurname = surnames[Math.floor(Math.random() * surnames.length)];

        return {
            surname: randomSurname,
            name: randomName,
            lastname: `${randomName}ович`,
            year: 2000 + Math.floor(Math.random() * 5),
            course: Math.floor(Math.random() * 4) + 1,
            grade: Math.floor(Math.random() * 3) + 3,
            studno: Math.floor(Math.random() * 90000) + 10000
        };
    },

    showFields(show) {
        const editFields = document.getElementById('editStudentFields');
        const addFields = document.getElementById('addStudentFields');
        if (editFields) editFields.style.display = show ? 'block' : 'none';
        if (addFields) addFields.style.display = show ? 'block' : 'none';
    }
};

// Загрузка студентов
async function loadStudents() {
    try {
        const students = await api.getAllStudents();
        const tbody = document.getElementById('studentsTableBody');
        const selectedId = window.selectedRowType === 'Student' ? window.selectedRowId : null;

        if (!students || students.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8">Нет студентов</td></tr>';
            return;
        }

        tbody.innerHTML = students.map(student => {
            const p = studentOps.prepareForTable(student);
            const isSelected = selectedId === student.id;
            return `
                <tr onclick="selectStudent('${student.id}')"
                    style="cursor:pointer"
                    class="${isSelected ? 'selected' : ''}">
                    <td>
                        <input type="radio"
                               name="selectedStudent"
                               value="${student.id}"
                               onclick="event.stopPropagation(); selectStudent('${student.id}')"
                               ${isSelected ? 'checked' : ''}>
                    </td>
                    <td>${p.fullName}</td>
                    <td>${student.year}</td>
                    <td>${p.age}</td>
                    <td>${student.course}</td>
                    <td>${p.gradeText}</td>
                    <td>${p.groupName}</td>
                    <td>
                        <button class="primary small" onclick="event.stopPropagation(); doTransfer('${student.id}')">➡️ Перевод</button>
                        <button class="primary small" onclick="event.stopPropagation(); doAcademicLeave('${student.id}')">📚 Академ</button>
                        <button class="primary small" onclick="event.stopPropagation(); doShowStudentInfo('${student.id}')">ℹ️ Инфо</button>
                    </td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Ошибка загрузки студентов:', error);
        const tbody = document.getElementById('studentsTableBody');
        if (tbody) tbody.innerHTML = '<tr><td colspan="8">Ошибка загрузки: ' + error.message + '</td></tr>';
    }
}

// Выбор студента
function selectStudent(id) {
    if (typeof window.updateSelection === 'function') {
        window.updateSelection(id, 'Student');
    }
    loadStudents();
}

// Перевод на следующий курс
async function doTransfer(id) {
    if (!id) return;
    try {
        const result = await api.transferToNextCourse(id);
        alert(result);
        await Promise.all([
            loadStudents(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка перевода: ' + error.message);
    }
}

// Академический отпуск
async function doAcademicLeave(id) {
    if (!id) return;
    try {
        const result = await api.goToAcademicLeave(id);
        alert(result);
        await Promise.all([
            loadStudents(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка академ. отпуска: ' + error.message);
    }
}

// Показать информацию о студенте
async function doShowStudentInfo(id) {
    if (!id) return;
    try {
        const [info, age, role, salary] = await Promise.all([
            api.getStudentInfo(id),
            api.getStudentAge(id),
            api.getStudentRole(id),
            api.getStudentSalary(id)
        ]);
        alert(`Информация о студенте:\n${info}\nВозраст: ${age}\nРоль: ${role}\nСтипендия: ${salary} руб.`);
    } catch (error) {
        alert('Ошибка получения информации: ' + error.message);
    }
}

// Автостудент
async function autoAddStudent() {
    try {
        const data = studentOps.getAutoData();
        const newStudent = await api.createStudent(data);
        alert(`Создан студент: ${newStudent.surname} ${newStudent.name}`);
        await Promise.all([
            loadStudents(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка: ' + error.message);
    }
}

async function autoAddStudent2() {
    try {
        // Используем endpoint /api/students/auto, который внутри вызывает
        // параметризованный конструктор Student(String, String, String, int, int, int, int)
        const newStudent = await api.createStudentAuto({
            surname: 'Специальный',
            name: 'Авто',
            lastname: 'Автович',
            year: 2001,
            course: 1,
            grade: 5,
            studno: 99999
        });
        alert(`Создан студент через параметризованный конструктор: ${newStudent.surname} ${newStudent.name}`);
        await Promise.all([
            loadStudents(),
            typeof loadAllData === 'function' ? loadAllData() : Promise.resolve()
        ]);
    } catch (error) {
        alert('Ошибка: ' + error.message);
    }
}
