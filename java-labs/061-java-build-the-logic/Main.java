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

        class Prime {
            static boolean check(int n) {
                if (n < 2) return false;
                for (int d=2; d <= n/d; d++)
                    if (n % d == 0) return false;
                return true;
            }
        }
        System.out.println(Prime.check(17));
        System.out.println(Prime.check(21));
    }
}
