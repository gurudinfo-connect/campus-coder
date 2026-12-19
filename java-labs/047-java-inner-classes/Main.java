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

        class Outer {
            int value = 7;
            class Inner { int read() { return value; } }
        }
        Outer outer = new Outer();
        Outer.Inner inner = outer.new Inner();
        System.out.println(inner.read());
    }
}
