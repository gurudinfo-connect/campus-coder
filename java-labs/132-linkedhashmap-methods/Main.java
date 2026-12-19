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

        LinkedHashMap<String,Integer> m = new LinkedHashMap<>();
        m.put("SQL", 1); m.put("Java", 2);
        m.put("SQL", 3);
        System.out.println(m.keySet());
        System.out.println(m.values());
    }
}
