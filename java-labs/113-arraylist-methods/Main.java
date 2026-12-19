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

        ArrayList<String> list = new ArrayList<>(List.of("Java", "SQL"));
        list.add("CSS");
        System.out.println(list.set(1, "Python"));
        System.out.println(list);
        System.out.println(list.contains("SQL"));
    }
}
