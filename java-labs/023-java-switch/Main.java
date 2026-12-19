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

        int day = 2;
        String session = switch (day) {
            case 1 -> "HTML";
            case 2 -> "Java";
            default -> "Revision";
        };
        System.out.println(session);
    }
}
