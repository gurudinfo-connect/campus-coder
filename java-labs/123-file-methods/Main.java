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
        File file = new File(dir.toFile(), "note.txt");
        System.out.println(file.createNewFile());
        System.out.println(file.isFile());
        System.out.println(file.getName());
        file.delete();
        Files.delete(dir);
    }
}
