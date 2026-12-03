package com.aitesterblueprint.salesforce.tests;

import com.aitesterblueprint.salesforce.pages.LoginPage;
import io.qameta.allure.Description;
import io.qameta.allure.Feature;
import io.qameta.allure.Story;
import java.util.UUID;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

@Feature("Salesforce login")
public class InvalidLoginTest {
    private WebDriver driver;

    @BeforeMethod
    public void setUp() throws Exception {
        ChromeOptions options = new ChromeOptions();
        if (Boolean.getBoolean("selenium.headless")) {
            options.addArguments("--headless=new");
        }
        options.addArguments("--start-maximized");
        driver = new ChromeDriver(options);
    }

    @Test
    @Story("Invalid credentials")
    @Description("Verifies Salesforce rejects a synthetic username and invalid password.")
    public void invalidCredentialsDisplayLoginError() throws Exception {
        String invalidUsername = "selenium-invalid-" + UUID.randomUUID() + "@example.invalid";
        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.enterCredentials(invalidUsername, UUID.randomUUID().toString()).submit();
        Assert.assertFalse(loginPage.waitForLoginError().isBlank(), "Salesforce should display a login error.");
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() throws Exception {
        if (driver != null) {
            driver.quit();
        }
    }
}
