export const fillContactForm = async (page, data) => {
  await page.getByLabel("Name").fill(data.name);
  await page.getByLabel("Email").fill(data.email);
  await page.getByLabel("Phone").fill(data.phone);
  await page.getByLabel("Company").fill(data.company);
  await page.getByLabel("Website").fill(data.website);
  await page.getByLabel("Number of Employees").selectOption(data.employees);
};

export const submitAndConfirm = async (page) => {
  await page.getByRole("button", { name: "Request a call back" }).click();
  await page.waitForURL("**/thank-you.html**");
};

export async function gotoWithRetry(page, url, attempts = 3) {
  for (let i = 1; i <= attempts; i++) {
    try {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      return;
    } catch (error) {
      if (i === attempts) throw error; // all attempts failed → fail loudly
      await page.waitForTimeout(1000); // brief pause, let the cold site wake up
    }
  }
}
