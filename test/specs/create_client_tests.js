import { expect } from "@wdio/globals";
import CreateClient from "../page_objects/clients/CreateClient.js";

describe("Create Client Dialog", () => {
    beforeEach(async () => {
        await CreateClient.init();
    });

    it("Create button should open Create dialog", async () => {
        await expect(CreateClient.dialog).toBeExisting();
    });
});
