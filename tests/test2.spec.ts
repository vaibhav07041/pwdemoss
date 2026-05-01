import{test,expect} from "@playwright/test";


test("Verify page title",async ({page})=>{

    await page.goto("https://automationexercise.com/")

    let titlee:string=await page.title()
    console.log("Title:",titlee);

    //expect(page).toHaveTitle





})