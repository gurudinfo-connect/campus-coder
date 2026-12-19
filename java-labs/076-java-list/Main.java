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

        List<String> courses = new ArrayList<>(List.of("Java", "SQL"));
        courses.add(1, "Python");
        courses.set(0, "Core Java");
        System.out.println(courses);
    }
}
