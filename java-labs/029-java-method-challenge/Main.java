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

        class Stats {
            static double average(int a, int b) {
                return (a + (double) b) / 2;
            }
        }
        System.out.println(Stats.average(80, 91));
        System.out.println(Stats.average(0, 0));
    }
}
