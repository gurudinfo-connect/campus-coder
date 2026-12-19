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

        Map<String,Integer> marks = new LinkedHashMap<>();
        marks.put("Anu", 80);
        marks.put("Ravi", 90);
        marks.put("Anu", 85);
        System.out.println(marks.get("Anu"));
        System.out.println(marks.getOrDefault("Meera", 0));
    }
}
