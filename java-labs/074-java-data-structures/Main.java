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

        List<String> lessons = List.of("Java", "SQL", "Java");
        Set<String> unique = new LinkedHashSet<>(lessons);
        System.out.println(lessons.size());
        System.out.println(unique.size());
    }
}
