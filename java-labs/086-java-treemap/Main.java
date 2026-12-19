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

        TreeMap<Integer,String> courses = new TreeMap<>();
        courses.put(3, "SQL");
        courses.put(1, "Java");
        courses.put(2, "CSS");
        System.out.println(courses);
        System.out.println(courses.firstKey());
    }
}
