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
        Files.writeString(p, "Java");
        try (FileReader r = new FileReader(p.toFile(), StandardCharsets.UTF_8)) {
            System.out.println((char) r.read());
        }
        Files.delete(p);
    }
}
