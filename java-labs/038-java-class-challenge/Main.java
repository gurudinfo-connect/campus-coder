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

        class Enrollment {
            private int done;
            void complete() { if (done < 3) done++; }
            int remaining() { return 3 - done; }
        }
        Enrollment e = new Enrollment();
        for (int i=0; i<5; i++) e.complete();
        System.out.println(e.remaining());
    }
}
