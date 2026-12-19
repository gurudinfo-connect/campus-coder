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

        LocalDate due = LocalDate.of(2026, 12, 10);
        System.out.println(due.plusDays(7));
        System.out.println(due.getDayOfMonth());
        System.out.println(due.format(DateTimeFormatter.ISO_LOCAL_DATE));
    }
}
