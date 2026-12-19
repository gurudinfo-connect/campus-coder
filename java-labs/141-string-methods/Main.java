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

        String s = "  Java Course  ";
        System.out.println(s.strip());
        System.out.println(s.strip().substring(0,4));
        System.out.println(s.contains("Course"));
        System.out.println(s.replace("Java", "SQL").strip());
    }
}
