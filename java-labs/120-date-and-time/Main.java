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

        LocalDate day = LocalDate.parse("2026-12-01");
        System.out.println(day.plusDays(3));
        System.out.println(day.getYear());
        System.out.println(ChronoUnit.DAYS.between(day, day.plusWeeks(2)));
    }
}
