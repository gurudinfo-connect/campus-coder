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

        Map<String,Integer> tasks = new LinkedHashMap<>();
        tasks.put("Java", 1);
        tasks.put("SQL", 2);
        tasks.put("Java", 3);
        System.out.println(tasks);
    }
}
