class Car {

    String make;
    String model;
    int year;

    void displayDetails() {
        System.out.println("Make: " + make);
        System.out.println("Model: " + model);
        System.out.println("Year: " + year);
    }
}

public class CarDemo {

    public static void main(String[] args) {

        Car car1 = new Car();

        car1.make = "Honda";
        car1.model = "City";
        car1.year = 2022;

        car1.displayDetails();
    }
}