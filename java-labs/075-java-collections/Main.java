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

        Collection<String> topics = new ArrayList<>();
        topics.add("Java");
        topics.add("SQL");
        System.out.println(topics.contains("SQL"));
        System.out.println(topics.size());
    }
}
