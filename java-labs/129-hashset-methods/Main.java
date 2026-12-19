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

        HashSet<Integer> a = new HashSet<>(List.of(1,2,3));
        a.retainAll(Set.of(2,3,4));
        System.out.println(new TreeSet<>(a));
        System.out.println(a.contains(1));
    }
}
