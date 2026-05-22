// ================================================================
//  ВКЛАДКА "СПИСОК" — связанные таблицы по ID преподавателя
// ================================================================

async function loadTeacherRelated() {
    const input = document.getElementById('teacherIdInput');
    const id = input.value.trim();

    if (!id) {
        alert('Введите ID преподавателя');
        return;
    }

    try {
        const data = await api.getTeacherRelated(id);
        showTeacherInfo(data.teacher);
        showRelatedTables(data.groups);
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка загрузки: ' + error.message);
        document.getElementById('teacherInfoPanel').style.display = 'none';
        document.getElementById('relatedTablesContainer').style.display = 'none';
    }
}

function showTeacherInfo(teacher) {
    const panel = document.getElementById('teacherInfoPanel');
    const content = document.getElementById('teacherInfoContent');

    let statusName = '';
    switch (teacher.status) {
        case 'assistant': statusName = 'Ассистент'; break;
        case 'docent': statusName = 'Доцент'; break;
        case 'professor': statusName = 'Профессор'; break;
        default: statusName = teacher.status;
    }

    content.innerHTML = `
        <strong>${teacher.surname} ${teacher.name} ${teacher.lastname}</strong><br>
        Год рождения: ${teacher.year}<br>
        Должность: ${statusName}<br>
        Стаж: ${teacher.experience} лет
    `;

    panel.style.display = 'block';
}

function showRelatedTables(groups) {
    const container = document.getElementById('relatedTablesContainer');

    if (!groups || groups.length === 0) {
        container.innerHTML = '<div class="panel"><p>Этот преподаватель не курирует ни одной группы.</p></div>';
        container.style.display = 'block';
        return;
    }

    let html = '';

    groups.forEach((group, index) => {
        // Карточка группы
        html += `
            <div class="panel" style="margin-top:16px;">
                <h3>Группа: ${group.groupName}</h3>
                <p><strong>ID группы:</strong> ${group.id}</p>

                <h4>Студенты (${group.students ? group.students.length : 0})</h4>
                <table>
                    <thead>
                        <tr>
                            <th>ФИО</th>
                            <th>Год рождения</th>
                            <th>Возраст</th>
                            <th>Курс</th>
                            <th>Оценка</th>
                            <th>Номер студента</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        if (!group.students || group.students.length === 0) {
            html += '<tr><td colspan="6">Нет студентов в группе</td></tr>';
        } else {
            group.students.forEach(student => {
                let gradeText = '';
                if (student.grade === 5) gradeText = 'Отлично';
                else if (student.grade === 4) gradeText = 'Хорошо';
                else if (student.grade === 3) gradeText = 'Удовлетворительно';
                else if (student.grade === 0) gradeText = 'В академе';
                else gradeText = student.grade;

                const age = 2026 - student.year;

                html += `
                    <tr>
                        <td>${student.surname} ${student.name} ${student.lastname}</td>
                        <td>${student.year}</td>
                        <td>${age}</td>
                        <td>${student.course}</td>
                        <td>${gradeText}</td>
                        <td>${student.studno}</td>
                    </tr>
                `;
            });
        }

        html += `
                    </tbody>
                </table>
            </div>
        `;
    });

    container.innerHTML = html;
    container.style.display = 'block';
}
