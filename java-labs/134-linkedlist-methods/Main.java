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

        LinkedList<String> q = new LinkedList<>();
        q.offer("A"); q.offer("B");
        System.out.println(q.peekFirst());
        System.out.println(q.pollFirst());
        System.out.println(q.getLast());
    }
}
