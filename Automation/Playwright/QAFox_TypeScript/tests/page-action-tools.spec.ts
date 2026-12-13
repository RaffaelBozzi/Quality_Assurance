//aulas 27, 28, 29, 30 e 31 da playlist (https://www.youtube.com/watch?v=yQD8V-nsndQ&list=PLsjUcU8CQXGGV3LzJqIPgZCtoja2zohwo&index=27)
import {test} from '@playwright/test'

test('goto e click', async ({page}) => {
    await page.goto("https://tutorialsninja.com/demo/");
    await page.locator("//span[text()='My Account']").click();
    await page.locator("//a[text()='Register']").click();
});

test('force click - quando um elemento está coberto por outro na página', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m8.html");
    await page.waitForTimeout(5000);
    await page.getByRole("button", {name: "Submit"}).click({force: true});
});

test('programmatic click - clica sem simula a ação do usuário', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m8.html");
    await page.waitForTimeout(5000);
    await page.getByRole("button", {name: "Submit"}).dispatchEvent('click');
})

test('fill e pressSequentially', async ({page}) => {
    await page.goto("https://tutorialsninja.com/demo/");
    const searchBox = page.getByRole("textbox", {name: 'Search'})
    await searchBox.fill("Macbook");
    await page.waitForTimeout(1000);
    await searchBox.fill("HP"); //o comando fill() limpa o texto anterior e em seguida preenche o campo com a string completa de uma só vez, como num ctrl + c
    await searchBox.pressSequentially(" novo texto concatenado", {delay: 300}); //pressSequentially simula a digitação do usuário escrevendo um caractere por vez.
    await searchBox.clear();
});

test('check, uncheck e isChecked', async ({page}) => {
    await page.goto("https://omayo.blogspot.com");
    await page.locator("#radio2").check();
    if(!await page.locator("#checkbox2").isChecked()) {
        await page.locator("#checkbox2").check();
    }
    await page.locator("#checkbox2").uncheck();
    await page.locator("#checkbox1").uncheck();
    const status1 = await page.locator("#radio1").isChecked();
    const status2 = await page.locator("#checkbox2").isChecked();
    const status3 = await page.getByRole("checkbox").nth(4).isChecked();
    const status4 = await page.getByRole("checkbox").nth(3).isChecked();
    console.log(status1 + '\n' + status2 + '\n' + status3 + '\n' + status4);    
});

test('textContent e innerText - recuperar texto em tags', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m5.html");
    const textContentResult = await page.locator("#box").textContent();
    const innerTextResult = await page.locator("#box").innerText();

    console.log(textContentResult); //textContent vai pegar o texto oculto dentro da tag span
    console.log(innerTextResult); //innerText é o recomendado como padrão
});

test('recuperar o title da página', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m5.html");
    const pageTitle = await page.title();
    console.log(pageTitle);
});

test('recuperar a url da página', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m5.html");
    const pageURL = await page.title();
    console.log(pageURL);
});

test('pausar a execução do script', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m5.html");
    const elem = await page.locator("#ta1");
    await elem.fill('First text');
    await page.waitForTimeout(3000);
    await elem.clear();
    await page.waitForTimeout(3000);
    await elem.fill('Second text');
    await page.waitForTimeout(3000);
    await elem.fill('Thirth text');
});

test('Fechar a janela - commando close na página', async ({page}) => {
    await page.goto("https://omayo.blogspot.com");
    await page.getByRole('link', {name: "Open a popup window"}).click();
    await page.waitForTimeout(3000);
    await page.close(); //Encerra a janela em foco do playwright que é a primeira aberta, o popup continua aberto
});

test('Fechar todas as janelas - commando close no contexto', async ({page}) => {
    await page.goto("https://omayo.blogspot.com");
    await page.getByRole('link', {name: "Open a popup window"}).click();
    await page.waitForTimeout(3000);
    const context = await page.context();
    await context.close(); //o context é responsável por todas as páginas do browser, fechar o contexto fecha todas as páginas tbm
});

test('recuperar o valor de um atributo do HTML - comando getAttribute', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    const buttonLabel = await page.locator("input[class='gsc-search-button']").getAttribute("value");
    console.log(buttonLabel);
});

test('comandos de navegação - goto, goBack, goForward e reload', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    await page.waitForTimeout(1000);
    await page.goto("https://jqueryui.com/");
    await page.waitForTimeout(1000);
    await page.goBack();
    await page.waitForTimeout(1000);
    await page.goForward();
    await page.waitForTimeout(1000);
    await page.reload();
});

test('recuperar o código HTML da página - content', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/");
    const sourceCode = await page.content();
    console.log(sourceCode);
});

test('recuperar dados de um elemento da página - evaluate', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");

    //evaluate é usado para rodar código de javascript no contexto da página usando o elemento do locator como primeiro parâmetro.
    const elementTag = await page.locator("#ta1").evaluate( element => element.tagName); //neste caso é retornado o tagName do elemento
    console.log(elementTag);

    const elementFont = await page.getByText('Monday, May 13, 2013', { exact: true }).evaluate( element => {
        return getComputedStyle(element).getPropertyValue("font-size");
    });
    console.log(elementFont);

});

test('recuperar a posição de um elemento - boundingBox', async ({page}) => {
    await page.goto("https://tutorialsninja.com/demo/");
    const box = await page.getByRole("textbox", {name: "Search"}).boundingBox();
    console.log(box?.height);
    console.log(box?.width);
    console.log(box?.x);
    console.log(box?.y);
});

test('localizar multiplos elementos', async ({page}) => {
    await page.goto("https://omayo.blogspot.com/");
    const options = page.locator("#multiselect1 > option");

    for (let i = 0; i < await options.count(); i++) {
        const text = await options.nth(i).innerText();
        console.log(text);
    }
});

test('localizar multiplos elementos 2', async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/");
    const links = page.getByRole("link");

    for (let i = 0; i < await links.count(); i++) {
        const linkText = await links.nth(i).innerText();
        const linkURL = await links.nth(i).getAttribute("href");

        console.log(linkText + " - " + linkURL);
    }
});

test('localizar multiplos elementos 3', async ({page}) => {
    await page.goto("https://arunmotoori.github.io/m6.html");
    const links = page.locator("a");

    for (let i = 0; i < await links.count(); i++) {
        const link = links.nth(i);
        await link.click();
        await page.waitForLoadState(); //espera a pagina terminar de carregar; page.goBack() iria retornar à página anterior sem carregar a atual completamente
        await page.goBack();
    }
});