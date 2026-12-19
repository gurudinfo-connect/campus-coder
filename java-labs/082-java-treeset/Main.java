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

        TreeSet<Integer> scores = new TreeSet<>(List.of(80, 60, 90, 80));
        System.out.println(scores);
        System.out.println(scores.ceiling(75));
        System.out.println(scores.floor(75));
    }
}
