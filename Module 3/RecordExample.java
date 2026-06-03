record Person(String name, int age) {}

public class RecordExample {

    public static void main(String[] args) {

        Person p1 = new Person("Iqura", 20);

        System.out.println("Name: " + p1.name());
        System.out.println("Age: " + p1.age());
    }
}