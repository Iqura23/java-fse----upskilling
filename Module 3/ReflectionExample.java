import java.lang.reflect.Method;

class Student {
    public void display() {
        System.out.println("Student Method Called");
    }
}

public class ReflectionExample {
    public static void main(String[] args) {
        try {
            Class<?> cls = Class.forName("Student");

            System.out.println("Methods:");

            Method[] methods = cls.getDeclaredMethods();

            for (Method m : methods) {
                System.out.println(m.getName());
            }

            Object obj = cls.getDeclaredConstructor().newInstance();

            Method method = cls.getMethod("display");

            method.invoke(obj);

        } catch (Exception e) {
            System.out.println(e);
        }
    }
}