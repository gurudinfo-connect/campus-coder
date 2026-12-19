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

        try (InputStream in = new ByteArrayInputStream(
                new byte[]{65, 66})) {
            int b;
            while ((b = in.read()) != -1) {
                System.out.println((char) b);
            }
        }
    }
}
