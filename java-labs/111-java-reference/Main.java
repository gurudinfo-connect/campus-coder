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

        String text = "Java";
        System.out.println(text.length());
        System.out.println(Math.max(3, 7));
        System.out.println(Arrays.toString(new int[]{2, 4}));
    }
}
