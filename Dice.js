import java.util.Scanner;
import java.util.Random;

public class DiceGame {
    public static void main(String[] args) {

        // Create scanner for user input
        Scanner input = new Scanner(System.in);

        // Create random object for dice rolls
        Random rand = new Random();

        // Variable to track total winnings
        int totalWinnings = 0;

        int bet = -1;

        // Ensure user enters a valid non-negative bet
        while (bet < 0) {
            try {
                System.out.print("Enter your bet: ");
                bet = input.nextInt();

                if (bet < 0) {
                    System.out.println("Please enter a non-negative number.");
                }

            } catch (Exception e) {
                System.out.println("Invalid input. Enter a number.");
                input.nextLine(); // clear invalid input
            }
        }

        // Roll two dice
        int die1 = rand.nextInt(6) + 1;
        int die2 = rand.nextInt(6) + 1;

        int sum = die1 + die2;

        // Display dice result
        System.out.println("You rolled: " + sum);

        // Check win condition
        if (sum == 7 || sum == 11) {
            totalWinnings += bet * 4;
            System.out.println("You win!");
        } else {
            totalWinnings -= bet;
            System.out.println("You lose.");
        }

        // Display total winnings
        System.out.println("Total Winnings: $" + totalWinnings);

        input.close();
    }
}
