//aulas 27, 28, 29, 30 e 31 da playlist (https://www.youtube.com/watch?v=yQD8V-nsndQ&list=PLsjUcU8CQXGGV3LzJqIPgZCtoja2zohwo&index=27)
import test from "@playwright/test";

test('verificar se elemento está habilitado na página - comando isEnable e isDisable', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    let enableStatus = await page.getByRole("button", {name: "Button2"}).isEnabled();
    console.log(enableStatus);
    let disableStatus = await page.getByRole("button", {name: "Button2"}).isDisabled();
    console.log(disableStatus);
    console.log();
    
    enableStatus = await page.getByRole("button", {name: "Button1"}).isEnabled();
    console.log(enableStatus);
    disableStatus = await page.getByRole("button", {name: "Button1"}).isDisabled();
    console.log(disableStatus);
    console.log();

    enableStatus = await page.locator("#dte").isEnabled();
    console.log(enableStatus);
    await page.getByRole('button', { name: 'Check this' }).click();
    await page.locator("#dte").check(); //após clicar no botão "Check this" levará 10s para a checkbox ficar disponível, o commando check espera a disponibilidade de forma automática
    enableStatus = await page.locator("#dte").isEnabled();
    console.log(enableStatus);
});

test('Verificar se elemento está selecionado - comando isCheched', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    let selectedStatus = await page.locator("input[value='Bicycle']").isChecked();
    console.log(selectedStatus);
    selectedStatus = await page.locator("input[value='Bike']").isChecked();
    console.log(selectedStatus);
    selectedStatus = await page.locator("input[value='Book']").isChecked();
    console.log(selectedStatus);
    selectedStatus = await page.locator("input[value='Laptop']").isChecked();
    console.log(selectedStatus);
});

test('verificar visibilidade de um elemento na página - comando isVisible e isHidden', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    let visibleStatus = await page.getByRole("button", {name: "Button2"}).isVisible();
    console.log(visibleStatus);
    visibleStatus = await page.getByRole("button", {name: "Button2"}).isHidden();
    console.log(visibleStatus);
    
    const hiddenStatus = await page.locator("#hbutton").isHidden();
    console.log(hiddenStatus);
});

test('Verificar se elemento é editável - comando isEditable', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    let editableStatus = await page.getByRole('textbox', {name: 'search'}).isEditable();
    console.log(editableStatus);
    editableStatus = await page.locator("#rotb").isEditable();
    console.log(editableStatus);
});

test('waiting for a element to dissapear', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    await page.locator("#deletesuccess").waitFor({state: "hidden"});
    await page.locator("#alert2").click({timeout: 5000}); //change the timeout of click action for 5s
});