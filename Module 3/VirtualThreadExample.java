public class VirtualThreadExample {

    public static void main(String[] args) {

        for (int i = 1; i <= 100; i++) {

            int id = i;

            Thread.startVirtualThread(() -> {
                System.out.println("Virtual Thread " + id);
            });
        }

        try {
            Thread.sleep(1000);
        } catch (Exception e) {
        }
    }
}