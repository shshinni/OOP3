package org.example.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity

@PrimaryKeyJoinColumn(name = "person_id")

public class Teacher extends Person {

    @Column(nullable = false)
    private int experience;

    @Column(nullable = false)
    private String status = "assistant";

    // Связь "Один ко многим" с группами (преподаватель может курировать несколько групп)
    @OneToMany(mappedBy = "teacher")
    @JsonIgnore
    private List<Group> groups = new ArrayList<>();

    // JPA требует конструктор по умолчанию
    public Teacher() {
        super();
        this.experience = 0;
        this.status = "assistant";
    }

    // Конструктор с параметрами
    public Teacher(String surname, String name, String lastname, int year,
                   int experience, String status) {
        super(surname, name, lastname, year);
        this.experience = experience;
        this.status = status;
    }

    // Перегруженный метод Set
    public void set(String surname, String name, String lastname, int year,
                    int experience, String status) {
        super.set(surname, name, lastname, year);
        this.experience = experience;
        this.status = status;
    }



    @Override
    public double salary() {
        final int mrot = 20000;
        double result = 0;

        if (experience > 20)
            result = mrot * 5;
        else if (experience > 10)
            result = mrot * 4;
        else if (experience > 5)
            result = mrot * 3;
        else
            result = mrot * 2;

        if ("professor".equals(status))
            result += 15000;
        else if ("docent".equals(status))
            result += 5000;
        else if ("assistant".equals(status))
            result += 2500;

        return result;
    }

    @Override
    public String printRole() {
        return "Преподаватель";
    }

    public String showStatus() {
        return "Должность: " + status;
    }

    public String promote() {
        if ("assistant".equals(status)) {
            status = "docent";
            return "Преподаватель " + getSurname() + " " + getName() + " повышен до доцента!";
        } else if ("docent".equals(status)) {
            status = "professor";
            return "Преподаватель " + getSurname() + " " + getName() + " повышен до профессора!";
        } else {
            return "Преподаватель " + getSurname() + " уже имеет высшую должность";
        }
    }

    public String addYearOfExperience() {
        experience++;
        String result = "Преподаватель " + getSurname() + " отработал еще год. Стаж: " + experience + " лет";

        if (experience >= 10 && "assistant".equals(status)) {
            result += "\n  Поздравляем! По стажу положено повышение!\n" + promote();
        } else if (experience >= 20 && "docent".equals(status)) {
            result += "\n  Поздравляем! По стажу положено повышение!\n" + promote();
        }

        return result;
    }
}