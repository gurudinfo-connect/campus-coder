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

        int[] marks = {65, 80, 95};
        int sum = 0;
        boolean allPass = true;
        for (int m : marks) {
            sum += m;
            if (m < 50) allPass = false;
        }
        System.out.println(sum / (double) marks.length);
        System.out.println(allPass);
    }
}
