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

        class Course {
            String name = "Java";
            void show() {
                String name = "SQL";
                System.out.println(name + "/" + this.name);
            }
        }
        new Course().show();
    }
}
