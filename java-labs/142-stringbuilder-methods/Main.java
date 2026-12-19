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

        StringBuilder b = new StringBuilder("Java");
        b.append(" SQL");
        b.insert(0, "CC ");
        System.out.println(b);
        b.delete(0, 3);
        System.out.println(b.toString());
    }
}
