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

        LinkedList<String> queue = new LinkedList<>();
        queue.addLast("Anu");
        queue.addLast("Ravi");
        queue.addFirst("Meera");
        System.out.println(queue.removeFirst());
        System.out.println(queue);
    }
}
