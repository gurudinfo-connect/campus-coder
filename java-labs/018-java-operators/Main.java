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

        int a = 7, b = 2;
        System.out.println(a / b);
        System.out.println(a % b);
        System.out.println(a > b && b > 0);
        a += 3;
        System.out.println(a);
    }
}
