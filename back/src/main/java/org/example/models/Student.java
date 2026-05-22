package org.example.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.fasterxml.jackson.annotation.JsonBackReference;


@Getter
@Setter
@Entity
@PrimaryKeyJoinColumn(name = "person_id")
public class Student extends Person {

    @Column(nullable = false)
    private int grade;

    @Column(nullable = false)
    private int course;

    @Column(nullable = false)
    private int studno;

    // Связь "Многие к одному" с группой
    @ManyToOne
    @JoinColumn(name = "group_id")
    private Group group;

    // JPA требует конструктор по умолчанию
    public Student() {
        super();
        this.grade = 3;
        this.course = 1;
        this.studno = 0;
    }

    // Конструктор с параметрами
    public Student(String surname, String name, String lastname, int year,
                   int course, int grade, int studno) {
        super(surname, name, lastname, year);
        this.grade = grade;
        this.course = course;
        this.studno = studno;
    }

    // Конструктор с группой
    public Student(String surname, String name, String lastname, int year,
                   int course, int grade, int studno, Group group) {
        this(surname, name, lastname, year, course, grade, studno);
        this.group = group;
    }

    // Перегруженный метод Set
    public void set(String surname, String name, String lastname, int year,
                    int course, int grade) {
        super.set(surname, name, lastname, year);
        this.course = course;
        this.grade = grade;
    }

    @Override
    public double salary() {
        if (grade == 5)
            return 5000;
        else if (grade == 4)
            return 4000;
        else
            return 0;
    }

    @Override
    public String printRole() {
        return "Студент";
    }

    public String goAcademicLeave() {
        grade = 0;
        return "Студент " + getSurname() + " " + getName() + " ушел в академический отпуск";
    }

    public String nextCourse() {
        if (grade >= 3 && course < 5) {
            course++;
            return "Студент " + getSurname() + " " + getName() +
                    " переведен на " + course + " курс!";
        } else {
            return "Студент " + getSurname() + " " + getName() +
                    " уже на " + course + " курсе (выпускник)";
        }
    }

    public String outStudno(int studno) {
        this.studno = studno;
        return "Номер студенческого: " + studno;
    }
}
