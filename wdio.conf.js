export const config = {
    user: 'oauth-matheus19win-2d6e1',
    key: '0c3c4917-940b-4719-a359-d808cb1d41ca',
    hostname: 'ondemand.us-west-1.saucelabs.com',
    port: 443,
    path: '/wd/hub',

    specs: [
        './test/specs/**/*.js'
    ],
    
    maxInstances: 1,

    capabilities: [
        {
            platformName: 'Android',
            'appium:app': 'storage:filename=ebacshop.aab',
            'appium:deviceName': 'Android GoogleAPI Emulator',
            'appium:platformVersion': '12.0',
            'appium:automationName': 'UiAutomator2',
            'appium:disableIdLocatorAutoCompletion': true,
            'sauce:options': {
                build: 'appium-build-teste-ebacshop',
                name: 'Teste Ebacshop',
                deviceOrientation: 'PORTRAIT',
            },
        }
    ],

    logLevel: 'info',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'mocha',
    reporters: ['spec', ['allure', {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
    }]],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        await driver.takeScreenshot();
    },
}

