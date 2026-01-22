import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;

public class RegistrationFormTest {

    public static void main(String[] args) throws Exception {

        System.setProperty("webdriver.chrome.driver", "C:\\chromedriver.exe");

        WebDriver driver = new ChromeDriver();
        driver.get("file:///C:/Users/Pranjal/Desktop/Frugual-Testing/index.html");


        System.out.println("URL: " + driver.getCurrentUrl());
        System.out.println("Title: " + driver.getTitle());


        driver.findElement(By.id("firstName")).sendKeys("John");
        driver.findElement(By.id("email")).sendKeys("john@gmail.com");
        driver.findElement(By.id("phone")).sendKeys("9876543210");

        driver.findElement(By.xpath("//input[@name='gender' and @value='Male']")).click();

        driver.findElement(By.id("submitBtn")).click();
        Thread.sleep(2000);


        driver.findElement(By.id("lastName")).sendKeys("Doe");
        driver.findElement(By.id("password")).sendKeys("Test@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");
        driver.findElement(By.id("terms")).click();

        Thread.sleep(1000);
        driver.findElement(By.id("submitBtn")).click();
        Thread.sleep(2000);


        Select country = new Select(driver.findElement(By.id("country")));
        country.selectByVisibleText("India");
        Thread.sleep(1000);

        Select state = new Select(driver.findElement(By.id("state")));
        state.selectByVisibleText("UP");
        Thread.sleep(1000);

        Select city = new Select(driver.findElement(By.id("city")));
        city.selectByVisibleText("Delhi");
        Thread.sleep(1000);

        System.out.println("Automation Completed Successfully ✅");

        driver.quit();
    }
}
