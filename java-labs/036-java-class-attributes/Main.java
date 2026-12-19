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

        class Student {
            static final String COLLEGE = "CC";
            int marks;
        }
        Student s = new Student();
        s.marks = 90;
        System.out.println(Student.COLLEGE + " " + s.marks);
    }
}
