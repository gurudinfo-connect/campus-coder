import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.regex.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws Exception {

        record Student(String name, int score) {}
        List<Student> students = new ArrayList<>(List.of(
            new Student("Ravi", 80), new Student("Anu", 80),
            new Student("Meera", 95)));
        students.sort(Comparator.comparingInt(Student::score)
            .reversed().thenComparing(Student::name));
        for (Student s : students) System.out.println(s.name());
    }
}
