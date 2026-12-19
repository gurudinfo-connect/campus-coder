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

        int points = 87;
        double wide = points;
        int truncated = (int) 8.9;
        int parsed = Integer.parseInt("42");
        System.out.println(wide + " " + truncated + " " + parsed);
    }
}
