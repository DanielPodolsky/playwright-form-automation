import { chromium } from "playwright";
import { formData } from "./formData.js";
import {
  fillContactForm,
  submitAndConfirm,
  gotoWithRetry,
} from "./formActions.js";

let browser, context, page;

try {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  await gotoWithRetry(page, "https://test.netlify.app/");

  await fillContactForm(page, formData);

  // Capture the completed form as evidence before submitting
  await page.screenshot({
    path: "screenshots/form-filled-before-submit.png",
    fullPage: true,
  });

  await submitAndConfirm(page);

  console.log("Form submitted successfully, navigated to thank-you page.");
} catch (error) {
  console.error("An error occurred during automation:", error);
} finally {
  await context?.close();
  await browser?.close();
}
