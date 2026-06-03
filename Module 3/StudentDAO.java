import java.sql.*;

public class StudentDAO {

    public static void main(String[] args) {

        String url =
            "jdbc:mysql://localhost:3306/studentdb";

        String user = "root";
        String pass = "root";

        try {

            Connection con =
                DriverManager.getConnection(
                    url,
                    user,
                    pass
                );

            PreparedStatement insert =
                con.prepareStatement(
                    "INSERT INTO students VALUES (?, ?)"
                );

            insert.setInt(1, 1);
            insert.setString(2, "Iqura");

            insert.executeUpdate();

            PreparedStatement update =
                con.prepareStatement(
                    "UPDATE students SET name=? WHERE id=?"
                );

            update.setString(1, "Sara");
            update.setInt(2, 1);

            update.executeUpdate();

            System.out.println("Insert and Update Successful");

            con.close();

        } catch (Exception e) {

            System.out.println(e);
        }
    }
}