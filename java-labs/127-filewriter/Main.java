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

        Path p = Files.createTempFile("cc-java", ".txt");
        try (FileWriter w = new FileWriter(p.toFile(), StandardCharsets.UTF_8)) {
            w.write("Java");
            w.append('!');
        }
        System.out.println(Files.readString(p));
        Files.delete(p);
    }
}
