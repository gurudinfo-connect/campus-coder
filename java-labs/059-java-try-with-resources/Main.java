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

        try (BufferedReader reader = new BufferedReader(
                new StringReader("Java\nSQL"))) {
            System.out.println(reader.readLine());
            System.out.println(reader.readLine());
        }
    }
}
