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
            private final Set<String> allowed = Set.of("J01", "J02", "J03");
            private final Set<String> done = new LinkedHashSet<>();
            boolean complete(String id) {
                if (!allowed.contains(id)) return false;
                return done.add(id);
            }
            int count() { return done.size(); }
            double percent() { return 100.0 * done.size() / allowed.size(); }
            void save(Path file) throws IOException {
                Files.write(file, done, StandardCharsets.UTF_8);
            }
            void load(Path file) throws IOException {
                Set<String> loaded = new LinkedHashSet<>();
                for (String id : Files.readAllLines(file, StandardCharsets.UTF_8)) {
                    if (!allowed.contains(id)) throw new IOException("Invalid ID");
                    loaded.add(id);
                }
                done.clear();
                done.addAll(loaded);
            }
        }

        Tracker tracker = new Tracker();
        System.out.println(tracker.complete("J01"));
        System.out.println(tracker.complete("J01"));
        System.out.println(tracker.complete("UNKNOWN"));
        tracker.complete("J02");
        Path file = Files.createTempFile("cc-progress", ".txt");
        try {
            tracker.save(file);
            Tracker restored = new Tracker();
            restored.load(file);
            System.out.println(restored.count());
            System.out.printf(Locale.ROOT, "%.2f%%%n", restored.percent());
        } finally {
            Files.deleteIfExists(file);
        }
    }
}
