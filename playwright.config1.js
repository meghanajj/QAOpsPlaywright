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
  reporter : 'html',
  retries: 1,
  workers:5,
  
  projects:[
    {
        name: "safari",
    use: {
            browserName: 'webkit',
            headless : false,
            actionTimeout: 10 * 1000,
            navigationTimeout: 30 * 1000,
            trace : 'retain-on-failure', //off,on , retain-on-d=failure
            screenshot : 'on',
            
  
        }
    },
     {
            name: "chrome",
    use: {
      browserName: 'chromium',
      headless : false,
      actionTimeout: 10 * 1000,
      navigationTimeout: 30 * 1000,
      trace : 'retain-on-failure', //off,on , retain-on-d=failure
      screenshot : 'on',
      ...devices['iPhone 11'],
      viewport: { width: 720, height: 720 } ,
      ignoreHttpsErrors: true,
      permissions: ['geolocation'],
      video: 'retain-on-failure' 
         }
    }]
 

});

module.exports = config;
