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

        TreeMap<Integer,String> m = new TreeMap<>();
        m.put(10,"A"); m.put(20,"B"); m.put(30,"C");
        System.out.println(m.floorKey(25));
        System.out.println(m.ceilingKey(25));
        System.out.println(m.subMap(10,true,30,false));
    }
}
