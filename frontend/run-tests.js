const { chromium } = require('playwright');

async function testHottyFlix() {
  console.log('Starting HottyFlix Platform Tests...\n');
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  const results = {
    passed: 0,
    failed: 0,
    errors: []
  };

  // Collect console errors
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  try {
    // Test 1: Homepage loads
    console.log('Test 1: Loading homepage...');
    await page.goto('http://localhost:3000', { timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');
    
    const title = await page.title();
    if (title.includes('HottyFlix')) {
      console.log('  ✓ Homepage loaded successfully');
      console.log('  ✓ Title:', title);
      results.passed++;
    } else {
      console.log('  ✗ Title mismatch');
      results.failed++;
    }

    // Test 2: Check main elements
    console.log('\nTest 2: Checking main elements...');
    
    const heroText = await page.locator('text=Bold Entertainment').isVisible();
    if (heroText) {
      console.log('  ✓ Hero section visible');
      results.passed++;
    } else {
      console.log('  ✗ Hero section not found');
      results.failed++;
    }

    const signInButton = await page.locator('text=Sign In').first().isVisible();
    if (signInButton) {
      console.log('  ✓ Sign In button visible');
      results.passed++;
    } else {
      console.log('  ✗ Sign In button not found');
      results.failed++;
    }

    const getStartedButton = await page.locator('text=Get Started').first().isVisible();
    if (getStartedButton) {
      console.log('  ✓ Get Started button visible');
      results.passed++;
    } else {
      console.log('  ✗ Get Started button not found');
      results.failed++;
    }

    // Test 3: Features section
    console.log('\nTest 3: Checking features section...');
    const features = ['HD Streaming', 'Multi-Profile', 'Secure & Private', 'Instant Access'];
    for (const feature of features) {
      const isVisible = await page.locator(`text=${feature}`).first().isVisible();
      if (isVisible) {
        console.log(`  ✓ ${feature} feature visible`);
        results.passed++;
      } else {
        console.log(`  ✗ ${feature} feature not found`);
        results.failed++;
      }
    }

    // Test 4: Pricing section
    console.log('\nTest 4: Checking pricing section...');
    const prices = ['₹29', '₹99', '₹249', '₹799'];
    for (const price of prices) {
      const isVisible = await page.locator(`text=${price}`).first().isVisible();
      if (isVisible) {
        console.log(`  ✓ ${price} price visible`);
        results.passed++;
      } else {
        console.log(`  ✗ ${price} price not found`);
        results.failed++;
      }
    }

    // Test 5: Content categories
    console.log('\nTest 5: Checking content categories...');
    const categories = ['Regional Dramas', 'Short Films', 'Creator Exclusives'];
    for (const category of categories) {
      const isVisible = await page.locator(`text=${category}`).first().isVisible();
      if (isVisible) {
        console.log(`  ✓ ${category} category visible`);
        results.passed++;
      } else {
        console.log(`  ✗ ${category} category not found`);
        results.failed++;
      }
    }

    // Test 6: Navigation to login
    console.log('\nTest 6: Testing navigation to login...');
    await page.click('text=Sign In');
    await page.waitForURL('**/auth/login**', { timeout: 10000 });
    
    const loginTitle = await page.locator('text=Welcome Back').isVisible();
    if (loginTitle) {
      console.log('  ✓ Login page navigation works');
      results.passed++;
    } else {
      console.log('  ✗ Login page navigation failed');
      results.failed++;
    }

    // Test 7: Login form elements
    console.log('\nTest 7: Checking login form elements...');
    const emailInput = await page.locator('input[type="email"]').isVisible();
    const passwordInput = await page.locator('input[type="password"]').isVisible();
    const signInSubmit = await page.locator('button:has-text("Sign In")').isVisible();
    
    if (emailInput) {
      console.log('  ✓ Email input visible');
      results.passed++;
    } else {
      console.log('  ✗ Email input not found');
      results.failed++;
    }
    
    if (passwordInput) {
      console.log('  ✓ Password input visible');
      results.passed++;
    } else {
      console.log('  ✗ Password input not found');
      results.failed++;
    }
    
    if (signInSubmit) {
      console.log('  ✓ Sign In submit button visible');
      results.passed++;
    } else {
      console.log('  ✗ Sign In submit button not found');
      results.failed++;
    }

    // Test 8: Social login buttons
    console.log('\nTest 8: Checking social login buttons...');
    const googleButton = await page.locator('text=Google').isVisible();
    const githubButton = await page.locator('text=GitHub').isVisible();
    
    if (googleButton) {
      console.log('  ✓ Google login button visible');
      results.passed++;
    } else {
      console.log('  ✗ Google login button not found');
      results.failed++;
    }
    
    if (githubButton) {
      console.log('  ✓ GitHub login button visible');
      results.passed++;
    } else {
      console.log('  ✗ GitHub login button not found');
      results.failed++;
    }

    // Test 9: Navigate to browse (demo mode)
    console.log('\nTest 9: Testing browse page...');
    await page.goto('http://localhost:3000/browse', { timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    
    // Wait for demo data to load
    const trendingTitle = await page.locator('text=Trending Now').isVisible({ timeout: 10000 }).catch(() => false);
    if (trendingTitle) {
      console.log('  ✓ Browse page loaded with demo data');
      results.passed++;
    } else {
      console.log('  ✗ Browse page demo data not loading');
      results.failed++;
    }

    // Test 10: Check browse navigation elements
    console.log('\nTest 10: Checking browse navigation elements...');
    const homeNav = await page.locator('text=Home').first().isVisible();
    const searchNav = await page.locator('input[placeholder="Search..."]').isVisible();
    
    if (homeNav) {
      console.log('  ✓ Home navigation visible');
      results.passed++;
    } else {
      console.log('  ✗ Home navigation not found');
      results.failed++;
    }
    
    if (searchNav) {
      console.log('  ✓ Search input visible');
      results.passed++;
    } else {
      console.log('  ✗ Search input not found');
      results.failed++;
    }

    // Test 11: Check footer
    console.log('\nTest 11: Checking footer elements...');
    await page.goto('http://localhost:3000', { timeout: 30000 });
    
    const privacyLink = await page.locator('text=Privacy Policy').isVisible();
    const termsLink = await page.locator('text=Terms of Service').isVisible();
    const copyright = await page.locator('text=© 2024 HottyFlix').isVisible();
    
    if (privacyLink) {
      console.log('  ✓ Privacy Policy link visible');
      results.passed++;
    } else {
      console.log('  ✗ Privacy Policy link not found');
      results.failed++;
    }
    
    if (termsLink) {
      console.log('  ✓ Terms of Service link visible');
      results.passed++;
    } else {
      console.log('  ✗ Terms of Service link not found');
      results.failed++;
    }
    
    if (copyright) {
      console.log('  ✓ Copyright notice visible');
      results.passed++;
    } else {
      console.log('  ✗ Copyright notice not found');
      results.failed++;
    }

    // Test 12: Check responsive design
    console.log('\nTest 12: Testing responsive design...');
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload({ timeout: 30000 });
    await page.waitForLoadState('domcontentloaded');
    
    const mobileGetStarted = await page.locator('button:has-text("Get Started")').first().isVisible();
    if (mobileGetStarted) {
      console.log('  ✓ Mobile view renders correctly');
      results.passed++;
    } else {
      console.log('  ✗ Mobile view has issues');
      results.failed++;
    }

    // Report console errors
    console.log('\n--- Console Errors ---');
    const criticalErrors = consoleErrors.filter(e => 
      !e.includes('localhost:8000') && 
      !e.includes('API') &&
      !e.includes('Failed to load resource')
    );
    
    if (criticalErrors.length === 0) {
      console.log('  ✓ No critical console errors');
      results.passed++;
    } else {
      console.log('  ✗ Console errors found:');
      criticalErrors.forEach(e => console.log('    -', e));
      results.failed++;
    }

  } catch (error) {
    console.error('Test failed with error:', error.message);
    results.errors.push(error.message);
    results.failed++;
  } finally {
    await browser.close();
  }

  // Summary
  console.log('\n========================================');
  console.log('TEST SUMMARY');
  console.log('========================================');
  console.log(`Total Tests: ${results.passed + results.failed}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);
  console.log(`Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(1)}%`);
  console.log('========================================\n');

  return results;
}

// Run tests
testHottyFlix()
  .then(results => {
    process.exit(results.failed > 0 ? 1 : 0);
  })
  .catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  });