import { expect } from "@wdio/globals"
import LoginPage from "../page_objects/login.js"
import SecurePage from "../page_objects/secure.js"

describe("My Login application", () => {
    it("should login with valid credentials", async () => {
        await LoginPage.open();

        await LoginPage.login("tomsmith", "SuperSecretPassword!");
        await expect(SecurePage.flashAlert).toBeExisting();
        await expect(SecurePage.flashAlert).toHaveText(
            expect.stringContaining("You logged into a secure area!"),
        );
    });
});
