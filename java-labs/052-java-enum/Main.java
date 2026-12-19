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

        enum Status { NEW, ACTIVE, DONE }
        Status s = Status.ACTIVE;
        System.out.println(s.name());
        System.out.println(Arrays.toString(Status.values()));
    }
}
