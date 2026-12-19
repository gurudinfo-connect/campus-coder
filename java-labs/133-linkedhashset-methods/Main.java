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

        LinkedHashSet<String> set = new LinkedHashSet<>();
        set.add("CSS"); set.add("Java"); set.add("CSS");
        System.out.println(set);
        set.remove("CSS"); set.add("CSS");
        System.out.println(set);
    }
}
