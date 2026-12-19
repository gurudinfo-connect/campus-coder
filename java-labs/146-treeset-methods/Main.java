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

        TreeSet<Integer> s = new TreeSet<>(List.of(10,20,30));
        System.out.println(s.higher(20));
        System.out.println(s.floor(25));
        System.out.println(s.pollFirst());
        System.out.println(s);
    }
}
