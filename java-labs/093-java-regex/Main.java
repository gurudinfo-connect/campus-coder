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

        Pattern p = Pattern.compile("[A-Z]{2}\\d{3}");
        System.out.println(p.matcher("CS101").matches());
        Matcher m = p.matcher("Course CS101 is active");
        if (m.find()) System.out.println(m.group());
    }
}
