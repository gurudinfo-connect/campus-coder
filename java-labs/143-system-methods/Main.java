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

        int[] source = {1,2,3};
        int[] target = new int[2];
        System.arraycopy(source, 1, target, 0, 2);
        System.out.println(Arrays.toString(target));
        System.out.println(System.getProperty("java.version") != null);
    }
}
