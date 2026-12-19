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
            static int total(int... values) {
                int result = 0;
                for (int v : values) result += v;
                return result;
            }
        }
        System.out.println(Calc.total(10, 20, 30));
    }
}
