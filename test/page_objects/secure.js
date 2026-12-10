import { $ } from "@wdio/globals"
import Page from "./base.js";

class SecurePage extends Page {
    get flashAlert() {
        return $("#flash");
    }
}

export default new SecurePage();
