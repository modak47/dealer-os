import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
const baseURL=process.env.BIKEBUYER_VISUAL_ORIGIN||'http://127.0.0.1:3211';
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE??(process.platform==='win32'?['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(file=>existsSync(file)):undefined);
const outputDir=process.env.BIKEBUYER_VISUAL_OUTPUT||'test-results';
if(!['127.0.0.1','localhost'].includes(new URL(baseURL).hostname))throw new Error('Visual tests require a local BikeBuyer server.');
export default defineConfig({
 testDir:'tests',testMatch:['frontend.e2e.ts','contact.e2e.ts','make-model.e2e.ts','technical-trouble.e2e.ts','archive-remediation.e2e.ts','purchase-carousel.e2e.ts','editorial-photos.e2e.ts','carousel-controls.e2e.ts','font-images.e2e.ts','seo-phase-one.e2e.ts','phase-two-navigation.e2e.ts','phase-two-release.e2e.ts','launch-content.e2e.ts','valuation-recovery.e2e.ts','valuation-acceptance.e2e.ts'],workers:1,fullyParallel:false,timeout:90000,reporter:'line',
 outputDir,snapshotPathTemplate:process.env.BIKEBUYER_VISUAL_OUTPUT?`${outputDir.replaceAll('\\','/')}/live-rc-reference/{testFilePath}/{arg}{ext}`:'{testDir}/../test-results/live-rc-reference/{testFilePath}/{arg}{ext}',
 use:{baseURL,contextOptions:{reducedMotion:'reduce'},trace:'retain-on-failure',launchOptions:executablePath?{executablePath}:{}},
 webServer:process.env.BIKEBUYER_VISUAL_MANAGED==='1'?undefined:{command:'npm run dev:visual',url:baseURL,reuseExistingServer:true,timeout:120000},
});
