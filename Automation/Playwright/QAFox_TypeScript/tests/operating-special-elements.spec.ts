//aulas 34 ~ 38 e 41 da playlist (https://www.youtube.com/watch?v=yQD8V-nsndQ&list=PLsjUcU8CQXGGV3LzJqIPgZCtoja2zohwo&index=34)
import test from "@playwright/test";

const MONTHS: Record<string, number> = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
};

test("hadling calendar - ", async ({page}) => {
    test.setTimeout(1_000_000);
    // test.slow(); //triple default timeout
    const chooseYear = "2026";
    const chooseMonth = "January";
    const chooseDay = "18";

    await page.goto("https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html");
    await page.locator("#datepicker").click();

    let actualMonth = await page.locator(".ui-datepicker-month").innerText();
    let actualYear = await page.locator(".ui-datepicker-year").innerText();

    if(chooseYear > actualYear){
        while(!(actualYear === chooseYear && actualMonth === chooseMonth)){
            await page.getByText('Next').click();
            actualMonth = await page.locator(".ui-datepicker-month").innerText();
            actualYear = await page.locator(".ui-datepicker-year").innerText();
        }
    } else if (chooseYear < actualYear) {
        while(!(actualYear === chooseYear && actualMonth === chooseMonth)){
            await page.getByText('Prev').click();
            actualMonth = await page.locator(".ui-datepicker-month").innerText();
            actualYear = await page.locator(".ui-datepicker-year").innerText();
        }
    } else {
        while(MONTHS[actualMonth] < MONTHS[chooseMonth]){
            await page.getByText('Next').click();
            actualMonth = await page.locator(".ui-datepicker-month").innerText();
        }
        while(MONTHS[actualMonth] > MONTHS[chooseMonth]){
            await page.getByText('Prev').click();
            actualMonth = await page.locator(".ui-datepicker-month").innerText();
        }
    }
    
    await page.getByText(chooseDay, { exact: true }).click();
});