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

        Path file = Files.createTempFile("cc-java", ".bin");
        try (FileOutputStream out = new FileOutputStream(file.toFile())) {
            out.write(new byte[]{1, 2, 3});
        }
        System.out.println(Arrays.toString(Files.readAllBytes(file)));
        Files.delete(file);
    }
}
