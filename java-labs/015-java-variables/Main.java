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

        String student = "Anu";
        int marks = 85;
        final int MAX = 100;
        var course = "Java";
        System.out.println(student + ": " + marks + "/" + MAX);
    }
}
