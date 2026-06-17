const { Builder, By } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function rodarTesteSelenium() {
    let options = new chrome.Options();
    options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage');

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        // Localmente usa localhost, no deploy mudaremos para o IP do EC2
        await driver.get('http://localhost:3000'); 

        let elemento = await driver.findElement(By.id('status'));
        let texto = await elemento.getText();

        if (texto === 'Online') {
            console.log('✅ Teste do Selenium passou!');
        } else {
            console.error('❌ Teste do Selenium falhou.');
            process.exit(1);
        }
    } catch (error) {
        console.error('❌ Erro no Selenium:', error);
        process.exit(1);
    } finally {
        await driver.quit();
    }
}

rodarTesteSelenium();