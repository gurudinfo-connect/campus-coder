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

        class Student {
            private int marks;
            void setMarks(int n) {
                if (n < 0 || n > 100) throw new IllegalArgumentException();
                marks = n;
            }
            int getMarks() { return marks; }
        }
        Student s = new Student();
        s.setMarks(88);
        System.out.println(s.getMarks());
    }
}
