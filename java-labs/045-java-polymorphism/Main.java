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

        class Lesson { String label() { return "Lesson"; } }
        class Video extends Lesson {
            @Override String label() { return "Video"; }
        }
        Lesson lesson = new Video();
        System.out.println(lesson.label());
    }
}
