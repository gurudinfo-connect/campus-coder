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

        int[] marks = {80, 65, 92};
        marks[1] = 70;
        System.out.println(Arrays.toString(marks));
        int[][] grid = {{1, 2}, {3, 4}};
        System.out.println(grid[1][0]);
    }
}
