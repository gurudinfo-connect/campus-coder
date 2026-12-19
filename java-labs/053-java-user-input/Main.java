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

        try (Scanner sc = new Scanner("Anu\n85\n")) {
            String name = sc.nextLine();
            int marks = Integer.parseInt(sc.nextLine());
            System.out.println(name + ": " + marks);
        }
    }
}
