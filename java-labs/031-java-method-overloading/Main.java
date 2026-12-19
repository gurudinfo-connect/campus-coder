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
            static int add(int a, int b) { return a+b; }
            static double add(double a, double b) { return a+b; }
        }
        System.out.println(Calc.add(2, 3));
        System.out.println(Calc.add(2.5, 3.5));
    }
}
