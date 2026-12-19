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

        try (Scanner sc = new Scanner("10,20,30").useDelimiter(",")) {
            int sum = 0;
            while (sc.hasNextInt()) sum += sc.nextInt();
            System.out.println(sum);
        }
    }
}
