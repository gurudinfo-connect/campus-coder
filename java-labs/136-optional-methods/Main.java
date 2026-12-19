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

        Optional<String> value = Optional.of("Java");
        System.out.println(value.filter(s -> s.length() > 3).orElse("None"));
        System.out.println(value.map(String::length).orElse(0));
        System.out.println(Optional.empty().orElse("Fallback"));
    }
}
