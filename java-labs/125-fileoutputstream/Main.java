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

        Path p = Files.createTempFile("cc-java", ".bin");
        try (FileOutputStream out = new FileOutputStream(p.toFile())) {
            out.write(new byte[]{5,6,7}, 1, 2);
        }
        System.out.println(Arrays.toString(Files.readAllBytes(p)));
        Files.delete(p);
    }
}
