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

        Map<Character,Integer> count = new LinkedHashMap<>();
        for (char ch : "JAVA".toCharArray()) {
            count.merge(ch, 1, Integer::sum);
        }
        System.out.println(count);
    }
}
