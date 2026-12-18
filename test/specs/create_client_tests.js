import { expect } from "@wdio/globals";
import CreateClient from "../page_objects/clients/CreateClient.js";

describe("Create Client Dialog", () => {
    beforeEach(async () => {
        await CreateClient.init();
    });

    it("Create button should open Create dialog", async () => {
        await expect(CreateClient.dialog).toBeExisting();
    });

    // TODO: Should require a name
    // TODO: Create button should be inactive when all fields are empty
    // TODO: Create button should become active when a name is entered
    // TODO: Should create a client with only the name field specified
    // TODO: Should create a client with all fields specified
    // TODO: Should create a client with any optional fields specified
    // TODO: Name, Address, and Url fields should accept special characters
    // TODO: Name, Address, and Url fields should accept arbitrary Unicode characters
    // TODO: City and State fields should only accept letters, spaces, hyphens, apostrophes, and periods
    // TODO: Zip field should only accept letters, numbers, spaces, and hyphens
    // TODO: Phone Number fields should only accept numbers, spaces, parentheses, hyphens, and an optional plus at the beginning
    // TODO: Phone Number fields should accept a US phone number written in any common format
    // TODO: Phone Number fields should accept a non-US phone number written in any common format
    // TODO: Phone Number fields should require phone numbers to be at least 7 digits
    // TODO: Should allow zero to three phone numbers
    // TODO: All fields should reject inputs above their character limit
    // TODO: Card should update with the entered information
    // TODO: Dialog should close when the new client is created
    // TODO: Dialog should close when the Cancel button is clicked
    // TODO: Dialog should close when the Escape key is pressed
    // TODO: Dialog should close when the area outside the dialog is clicked
});
