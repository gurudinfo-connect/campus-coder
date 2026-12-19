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

        AtomicInteger total = new AtomicInteger();
        Thread a = new Thread(() -> total.incrementAndGet());
        Thread b = new Thread(() -> total.incrementAndGet());
        a.start(); b.start();
        a.join(); b.join();
        System.out.println(total.get());
    }
}
