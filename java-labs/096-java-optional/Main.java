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

        Optional<String> course = Optional.ofNullable("Java");
        System.out.println(course.map(String::toUpperCase).orElse("None"));
        System.out.println(Optional.empty().orElse("Missing"));
    }
}
