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

        String word = "Java";
        System.out.println(new StringBuilder(word).reverse());
        String sentence = "Learn Java today";
        System.out.println(sentence.trim().split("\\s+").length);
        System.out.println("Java".equalsIgnoreCase("java"));
    }
}
