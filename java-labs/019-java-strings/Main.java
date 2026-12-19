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

        String title = "Java Course";
        System.out.println(title.length());
        System.out.println(title.substring(0, 4));
        System.out.println(title.contains("Course"));
        System.out.println(title.toUpperCase(Locale.ROOT));
    }
}
