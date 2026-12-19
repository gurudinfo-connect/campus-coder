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
        Files.write(p, new byte[]{1,2,3});
        try (FileInputStream in = new FileInputStream(p.toFile())) {
            System.out.println(in.read());
            System.out.println(Arrays.toString(in.readAllBytes()));
        }
        Files.delete(p);
    }
}
