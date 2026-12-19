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

        List<Integer> marks = new ArrayList<>(List.of(40, 75, 30, 90));
        Iterator<Integer> it = marks.iterator();
        while (it.hasNext()) {
            if (it.next() < 50) it.remove();
        }
        System.out.println(marks);
    }
}
