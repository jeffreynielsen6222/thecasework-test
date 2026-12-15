import { $ } from "@wdio/globals";
import Page from "./Page.js";
import credentials from "../credentials.json" with { type: "json" };

class LoginPage extends Page {
    get usernameInput() {
        return $("input[data-testid='login-username']");
    }

    get passwordInput() {
        return $("input[data-testid='login-password']");
    }

    get loginButton() {
        return $("button[data-testid='login-submit']");
    }

    async login() {
        await this.usernameInput.setValue(credentials.username);
        await this.passwordInput.setValue(credentials.password);
        await this.loginButton.click();
    }

    open() {
        return super.open("");
    }
}

export default new LoginPage();
