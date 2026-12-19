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

        HashSet<String> codes = new HashSet<>();
        codes.add("J1");
        codes.add("J2");
        codes.add("J1");
        System.out.println(codes.size());
        System.out.println(codes.contains("J2"));
    }
}
