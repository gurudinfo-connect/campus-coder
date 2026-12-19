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

        StringWriter s = new StringWriter();
        try (BufferedWriter w = new BufferedWriter(s)) {
            w.write("CC");
            w.newLine();
            w.write("Java");
            w.flush();
        }
        System.out.println(s);
    }
}
