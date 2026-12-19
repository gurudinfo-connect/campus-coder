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

        class Grade {
            static boolean pass(int mark) { return mark >= 50; }
        }
        if (!Grade.pass(50)) throw new AssertionError("50");
        if (Grade.pass(49)) throw new AssertionError("49");
        System.out.println("2 tests passed");
    }
}
