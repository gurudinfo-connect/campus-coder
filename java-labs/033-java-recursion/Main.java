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

        class Calc {
            static long fact(int n) {
                if (n < 0 || n > 20) throw new IllegalArgumentException();
                if (n <= 1) return 1;
                return n * fact(n - 1);
            }
        }
        System.out.println(Calc.fact(5));
    }
}
