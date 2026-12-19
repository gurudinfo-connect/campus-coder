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

        class Box<T> {
            private final T value;
            Box(T value) { this.value = value; }
            T get() { return value; }
        }
        Box<String> box = new Box<>("Java");
        System.out.println(box.get());
    }
}
