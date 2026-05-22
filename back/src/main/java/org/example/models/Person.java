package org.example.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Getter
@Setter
@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@Table(name = "persons")
public abstract class Person {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false)
    private String surname;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String lastname;

    @Column(nullable = false)
    private int year;

    // конструктор по умолчанию для JPA
    public Person() {
        this.surname = "";
        this.name = "";
        this.lastname = "";
        this.year = 2000;
    }

    // Конструктор с параметрами
    public Person(String surname, String name, String lastname, int year) {
        this.surname = surname;
        this.name = name;
        this.lastname = lastname;
        this.year = year;
    }

    // Метод Set
    public void set(String surname, String name, String lastname, int year) {
        this.surname = surname;
        this.name = name;
        this.lastname = lastname;
        this.year = year;
    }

    // Метод Out
    public String out() {
        char nameInitial = (name == null || name.isEmpty()) ? '?' : name.charAt(0);
        char lastnameInitial = (lastname == null || lastname.isEmpty()) ? '?' : lastname.charAt(0);
        return "Информация: " + surname + " " + nameInitial + "." + lastnameInitial + ".";
    }

    // Метод Age
    public int age() {
        return 2026 - year;
    }

    // Абстрактные методы
    public abstract double salary();
    public abstract String printRole();
}