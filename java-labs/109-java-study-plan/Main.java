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

        int weeks = 6, daysPerWeek = 5, minutes = 45;
        System.out.println("Study hours: " + weeks*daysPerWeek*minutes/60.0);
    }
}
