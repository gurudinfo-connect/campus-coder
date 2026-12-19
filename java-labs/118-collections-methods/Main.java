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

        List<Integer> list = new ArrayList<>(List.of(5, 2, 5));
        Collections.sort(list);
        System.out.println(list);
        System.out.println(Collections.frequency(list, 5));
        Collections.reverse(list);
        System.out.println(list);
    }
}
