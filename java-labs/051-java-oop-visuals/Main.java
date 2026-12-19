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

        class Course { String title = "Java"; }
        class Enrollment {
            Course course = new Course();
        }
        Enrollment e = new Enrollment();
        System.out.println(e.course.title);
    }
}
