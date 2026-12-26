// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const  config = ({
  testDir: './tests',
  timeout: 30 * 1000,
  
  expect : {
      timeout: 5 * 1000,
  },
//   reporter : 'html',
  reporter: [['line'], ['html'], ['allure-playwright']],
  use: {
   

      browserName: 'webkit',
      headless : false,
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      trace : 'retain-on-failure', //off,on , retain-on-d=failure
      screenshot : 'on',
  
  },


});

module.exports = config;
