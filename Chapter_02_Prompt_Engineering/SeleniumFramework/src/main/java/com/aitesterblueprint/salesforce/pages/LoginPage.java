package com.aitesterblueprint.salesforce.pages;

import io.qameta.allure.Step;
import java.time.Duration;
import java.util.Objects;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class LoginPage {
    private static final String DEFAULT_LOGIN_URL = "https://login.salesforce.com/?login=1&locale=in";
    private final WebDriver driver;
    private final WebDriverWait wait;

    @FindBy(xpath = "//input[@id='username']")
    private WebElement username;

    @FindBy(xpath = "//input[@id='password']")
    private WebElement password;

    @FindBy(xpath = "//input[@id='Login']")
    private WebElement loginButton;

    @FindBy(xpath = "//input[@id='rememberUn']")
    private WebElement rememberMe;

    @FindBy(xpath = "//div[@id='error']")
    private WebElement loginError;

    public LoginPage(WebDriver driver) {
        this.driver = Objects.requireNonNull(driver, "driver must not be null");
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(20));
        PageFactory.initElements(driver, this);
    }

    @Step("Open the Salesforce login page")
    public LoginPage open() {
        String loginUrl = System.getenv("SF_LOGIN_URL");
        driver.get(loginUrl == null || loginUrl.isBlank() ? DEFAULT_LOGIN_URL : loginUrl);
        wait.until(ExpectedConditions.visibilityOf(username));
        return this;
    }

    @Step("Enter username and password")
    public LoginPage enterCredentials(String user, String pass) {
        WebElement userField = wait.until(ExpectedConditions.visibilityOf(username));
        userField.clear();
        userField.sendKeys(user);
        wait.until(ExpectedConditions.elementToBeClickable(loginButton)).click();
        WebElement passwordField = wait.until(ExpectedConditions.visibilityOf(password));
        passwordField.clear();
        passwordField.sendKeys(pass);
        return this;
    }

    @Step("Enable remember me")
    public LoginPage selectRememberMe() {
        WebElement checkbox = wait.until(ExpectedConditions.elementToBeClickable(rememberMe));
        if (!checkbox.isSelected()) {
            checkbox.click();
        }
        return this;
    }

    public boolean isRememberMeSelected() {
        return wait.until(ExpectedConditions.visibilityOf(rememberMe)).isSelected();
    }

    @Step("Submit login form")
    public LoginPage submit() {
        wait.until(ExpectedConditions.elementToBeClickable(loginButton)).click();
        return this;
    }

    public String waitForLoginError() {
        return wait.until(ExpectedConditions.visibilityOf(loginError)).getText();
    }

    public boolean hasAdvancedPastLoginPage() {
        return wait.until(driver -> !driver.getCurrentUrl().contains("login.salesforce.com"));
    }
}
