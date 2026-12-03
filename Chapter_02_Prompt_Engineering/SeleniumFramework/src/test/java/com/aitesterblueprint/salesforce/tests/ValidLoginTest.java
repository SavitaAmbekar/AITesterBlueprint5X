package com.aitesterblueprint.salesforce.tests;

import com.aitesterblueprint.salesforce.pages.LoginPage;
import io.qameta.allure.Description;
import io.qameta.allure.Feature;
import io.qameta.allure.Story;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.SkipException;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import org.testng.asserts.SoftAssert;

@Feature("Salesforce login")
public class ValidLoginTest {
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
    @Story("Valid credentials")
    @Description("Verifies configured Salesforce credentials advance beyond the login page.")
    public void validCredentialsAdvancePastLoginPage() throws Exception {
        String username = System.getenv("SF_USERNAME");
        String password = System.getenv("SF_PASSWORD");
        if (username == null || username.isBlank() || password == null || password.isBlank()) {
            throw new SkipException("Set SF_USERNAME and SF_PASSWORD to run the valid-login test.");
        }

        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.enterCredentials(username, password).selectRememberMe();
        SoftAssert assertions = new SoftAssert();
        assertions.assertTrue(loginPage.isRememberMeSelected(), "Remember me should be selected.");
        loginPage.submit();
        assertions.assertTrue(loginPage.hasAdvancedPastLoginPage(), "Valid credentials should advance past the login page.");
        assertions.assertAll();
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() throws Exception {
        if (driver != null) {
            driver.quit();
        }
    }
}
