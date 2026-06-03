import java.util.*;

public class LambdaExample {

    public static void main(String[] args) {

        List<String> names = new ArrayList<>();

        names.add("Zara");
        names.add("Ali");
        names.add("John");
        names.add("Sara");

        Collections.sort(names, (a, b) -> a.compareTo(b));

        System.out.println("Sorted List:");
        System.out.println(names);
    }
}