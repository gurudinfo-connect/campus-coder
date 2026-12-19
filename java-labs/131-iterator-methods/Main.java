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

        Iterator<String> it = List.of("Java", "SQL", "CSS").iterator();
        System.out.println(it.next());
        it.forEachRemaining(System.out::println);
        System.out.println(it.hasNext());
    }
}
