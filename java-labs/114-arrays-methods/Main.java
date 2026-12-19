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

        int[] a = {3, 1, 2};
        Arrays.sort(a);
        System.out.println(Arrays.binarySearch(a, 2));
        System.out.println(Arrays.toString(Arrays.copyOf(a, 4)));
        System.out.println(Arrays.equals(a, new int[]{1,2,3}));
    }
}
