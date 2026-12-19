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

        class Course { String title; }
        Course first = new Course();
        Course second = new Course();
        first.title = "Java";
        second.title = "SQL";
        System.out.println(first.title + " / " + second.title);
    }
}
