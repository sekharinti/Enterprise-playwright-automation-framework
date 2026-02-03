import { expect, test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import { decrypt, encrypt}from "../utils/cryptojsUtil";
import { encryptEnvFile, decryptEnvFile } from "../utils/EncryptEnvFile";


test ("simple login test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername(decrypt(process.env.userid!));
  await loginPage.fillPassword(decrypt(process.env.password!));
  
  const homePage = await loginPage.clickLoginButton();
  await homePage.expectServiceTitleToBeVisible();
 
});

test.skip ("Sample env test", async ({ page }) => {
//   const plaintext = "Hello, Playwright!";
//   const encryptedText = encrypt(plaintext);
//   console.log('SALT:', process.env.SALT);
//   console.log('Encrypted:', encryptedText);
//   const decryptedText = decrypt(encryptedText);
//   console.log('Decrypted:', decryptedText);

 //encryptEnvFile();
  

});

