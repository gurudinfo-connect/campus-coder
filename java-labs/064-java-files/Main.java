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

        Path dir = Files.createTempDirectory("cc-java");
        Path file = dir.resolve("notes.txt");
        System.out.println(file.getFileName());
        System.out.println(Files.exists(file));
        Files.delete(dir);
    }
}
