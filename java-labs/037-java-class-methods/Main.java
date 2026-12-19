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

        class Progress {
            int completed = 0;
            void finishLesson() { completed++; }
            int count() { return completed; }
        }
        Progress p = new Progress();
        p.finishLesson();
        System.out.println(p.count());
    }
}
