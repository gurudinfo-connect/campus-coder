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

        StringWriter target = new StringWriter();
        try (BufferedWriter out = new BufferedWriter(target)) {
            out.write("Java");
            out.newLine();
            out.write("SQL");
        }
        System.out.println(target.toString());
    }
}
