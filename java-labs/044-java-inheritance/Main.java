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

        class Person { String name = "Anu"; }
        class Student extends Person {
            String course = "Java";
        }
        Student s = new Student();
        System.out.println(s.name + " studies " + s.course);
    }
}
