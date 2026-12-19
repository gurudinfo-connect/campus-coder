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

        Pattern p = Pattern.compile("\\d+");
        Matcher m = p.matcher("CS12 and CS34");
        while (m.find()) System.out.println(m.group());
        System.out.println(p.matcher("a1b2").replaceAll("#"));
    }
}
