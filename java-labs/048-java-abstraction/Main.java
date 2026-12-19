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

        abstract class Shape { abstract int area(); }
        class Square extends Shape {
            int side = 4;
            @Override int area() { return side * side; }
        }
        Shape s = new Square();
        System.out.println(s.area());
    }
}
