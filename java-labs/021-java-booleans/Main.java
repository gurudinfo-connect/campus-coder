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

        int marks = 76;
        boolean eligible = marks >= 50;
        boolean submitted = true;
        System.out.println(eligible && submitted);
        System.out.println(!submitted);
    }
}
