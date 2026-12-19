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

        System.out.print("Course: ");
        System.out.println("Java");
        System.out.printf(Locale.ROOT, "%s = %d%n", "Marks", 85);
        System.out.printf(Locale.ROOT, "%.1f%n", 8.25);
    }
}
