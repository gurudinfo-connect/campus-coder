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

        try {
            int[] marks = {10};
            System.out.println(marks[2]);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number");
        } catch (IndexOutOfBoundsException e) {
            System.out.println("Invalid index");
        }
    }
}
