import{test, expect, Locator} from "@playwright/test"

test("Verify Playwright locators", async({page})=>{

await page.goto("https://2699794497002.serviceurl.in/sme/abfl-assisted/#/login"); // To launch a browser

 // 1. page.getByAltText() - identifies images (and similar elements) based on the alt attribute.
   // Use this locator when your element supports alt text such as img and area elements.

//const logo:Locator=page.getByAltText("abfl_icon");
//await expect(logo).toBeVisible();


// 2. page.getByText():  Find an element by the text it contains. You can match by a substring, exact string, or a regular expression
// Locate by visible text
// Use this locator to find non interactive elements like div, span, p, etc. 
// For interactive elements like button, a, input, etc. use role locators.
/*
  <p>welcome</p>
  <div>hellow</div>
  
*/
//const text:Locator=page.getByText("Welcome to our store");
//await expect(text).toBeVisible();
 
//await expect(page.getByText("Welcome to our store")).toBeVisible();   // full string/full text
//await expect(page.getByText("Welcome to")).toBeVisible();   // provided substring/partial text

  // await expect (page.getByText("LOGIN")).toBeVisible();

// 3. page.getByRole() - Locating by Role   ( role is not an attribute)
  /* Role locators include buttons, checkboxes, headings, links, lists, tables, 
     and many more and follow W3C specifications for ARIA role.
     Prefer for interactive elements like buttons, checkboxes, links, lists, headings, tables, etc.
*/

// await page.getByRole("link",{name:'Forgot Password?'}).click();


await page.getByPlaceholder('Username').fill('VAIBHAV_KK');




})