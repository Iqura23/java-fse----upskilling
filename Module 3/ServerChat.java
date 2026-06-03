import java.io.*;
import java.net.*;

public class ServerChat {
    public static void main(String[] args) {
        try {
            ServerSocket server = new ServerSocket(5000);

            System.out.println("Server is waiting...");

            Socket socket = server.accept();

            System.out.println("Client Connected");

            BufferedReader in =
                    new BufferedReader(
                            new InputStreamReader(socket.getInputStream()));

            PrintWriter out =
                    new PrintWriter(socket.getOutputStream(), true);

            out.println("Hello Client");

            System.out.println("Client says: " + in.readLine());

            socket.close();
            server.close();

        } catch (Exception e) {
            System.out.println(e);
        }
    }
}