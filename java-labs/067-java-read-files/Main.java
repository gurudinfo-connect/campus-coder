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
        Files.writeString(file, "80\n90\n");
        List<String> lines = Files.readAllLines(file);
        int sum = lines.stream().mapToInt(Integer::parseInt).sum();
        System.out.println(sum);
        Files.delete(file);
    }
}
