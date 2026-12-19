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

        HashMap<String,Integer> map = new HashMap<>();
        map.put("Java", 1);
        map.merge("Java", 2, Integer::sum);
        System.out.println(map.get("Java"));
        System.out.println(map.getOrDefault("CSS", 0));
    }
}
