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

        int[] marks = {80, 90, 70};
        int total = 0;
        for (int mark : marks) {
            total += mark;
            System.out.println("Running total: " + total);
        }
        System.out.println(total / 3.0);
    }
}
