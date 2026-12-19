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

        Path file = Files.createTempFile("cc-java", ".txt");
        Files.writeString(file, "Java\n");
        Files.writeString(file, "SQL\n", StandardOpenOption.APPEND);
        System.out.print(Files.readString(file));
        Files.delete(file);
    }
}
