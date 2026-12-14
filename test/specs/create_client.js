import { expect } from "@wdio/globals";
import CreateClient from "../page_objects/clients/create_dialog.js";

describe("Create Client Dialog", () => {
    it("Create button should open Create dialog", async () => {
        await CreateClient.init();
        await expect(CreateClient.dialog).toBeExisting();
    });
});
