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
        Files.write(file, new byte[]{10, 20, 30});
        try (FileInputStream in = new FileInputStream(file.toFile())) {
            System.out.println(in.read());
            System.out.println(in.read());
        }
        Files.delete(file);
    }
}
