import { fileURLToPath } from 'url';
import path from 'path';

// Fix for ES Modules (__dirname replacement)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Global project root
global.appRoot = path.resolve(__dirname, './');

export const config = {
    runner: 'local',

    framework: 'mocha',

    mochaOpts: {
        timeout: 600000
    },

    specs: [
        './playwright-tests/mobile/specs/**/*.js'
    ],

    services: [
        ['appium', {
            command: 'appium',
            args: {
                address: '0.0.0.0',
                port: 4725
            }
        }]
    ],

    port: 4725,  // Should match Appium service port

    capabilities: [
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'emulator-5554',
            'appium:platformVersion': '16',

            // Choose whichever app you want to launch
             "appium:app": "C:\\Users\\anand.lingakari\\Downloads\\ApiDemos.apk",
            //"appium:app": "C:\\Users\\anand.lingakari\\Downloads\\General-Store.apk",

            'appium:noReset': true,
            'appium:newCommandTimeout': 300
        }
    ]
};
