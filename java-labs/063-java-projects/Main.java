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

        class Tracker {
            private final Set<String> done = new LinkedHashSet<>();
            void complete(String id) { done.add(id); }
            int count() { return done.size(); }
        }
        Tracker t = new Tracker();
        t.complete("JAVA-01");
        t.complete("JAVA-02");
        t.complete("JAVA-01");
        System.out.println("Completed: " + t.count());
    }
}
