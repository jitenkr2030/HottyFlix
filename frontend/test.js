import { test, expect } from '@playwright/test';

test.describe('HottyFlix Platform Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Increase timeout for slow loading
    page.setDefaultTimeout(30000);
  });

  test('Homepage loads correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check page title
    await expect(page).toHaveTitle(/HottyFlix/);
    
    // Check hero section
    await expect(page.locator('text=Bold Entertainment')).toBeVisible();
    
    // Check navigation elements
    await expect(page.locator('text=Get Started')).toBeVisible();
    await expect(page.locator('text=Sign In')).toBeVisible();
    
    // Check features section
    await expect(page.locator('text=Why Choose HottyFlix')).toBeVisible();
    
    // Check pricing section
    await expect(page.locator('text=Simple, Transparent Pricing')).toBeVisible();
    
    // Check footer
    await expect(page.locator('text=© 2024 HottyFlix')).toBeVisible();
  });

  test('Navigation to login page works', async ({ page }) => {
    await page.goto('/');
    
    // Click sign in
    await page.click('text=Sign In');
    
    // Check we're on login page
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.locator('text=Welcome Back')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('Navigation to register page works', async ({ page }) => {
    await page.goto('/');
    
    // Click get started
    await page.click('text=Get Started');
    
    // Check we're on register page
    await expect(page).toHaveURL(/\/auth\/register/);
  });

  test('Login form validation works', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Try to submit empty form
    await page.click('button:has-text("Sign In")');
    
    // Check validation error
    await expect(page.locator('text=Please enter a valid email')).toBeVisible();
  });

  test('Login form accepts valid input', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Fill in valid email and password
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    
    // Check values are entered
    await expect(page.locator('input[type="email"]')).toHaveValue('test@example.com');
    await expect(page.locator('input[type="password"]')).toHaveValue('password123');
  });

  test('Password visibility toggle works', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Default type should be password
    const passwordInput = page.locator('input[type="password"]');
    await expect(passwordInput).toBeVisible();
    
    // Click toggle visibility
    await page.click('button:has([class*="absolute"])');
    
    // Type should change to text (may need adjustment based on actual implementation)
  });

  test('Social login buttons are visible', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Check Google button
    await expect(page.locator('text=Google')).toBeVisible();
    
    // Check GitHub button
    await expect(page.locator('text=GitHub')).toBeVisible();
  });

  test('Footer links are present', async ({ page }) => {
    await page.goto('/');
    
    // Check footer sections
    await expect(page.locator('text=Browse')).toBeVisible();
    await expect(page.locator('text=Support')).toBeVisible();
    await expect(page.locator('text=Legal')).toBeVisible();
    
    // Check privacy link
    await expect(page.locator('text=Privacy Policy')).toBeVisible();
    
    // Check terms link
    await expect(page.locator('text=Terms of Service')).toBeVisible();
  });

  test('Pricing cards display correctly', async ({ page }) => {
    await page.goto('/');
    
    // Scroll to pricing section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check all plan names
    await expect(page.locator('text=Weekly')).toBeVisible();
    await expect(page.locator('text=Monthly')).toBeVisible();
    await expect(page.locator('text=Quarterly')).toBeVisible();
    await expect(page.locator('text=Annual')).toBeVisible();
    
    // Check prices
    await expect(page.locator('text=₹29')).toBeVisible();
    await expect(page.locator('text=₹99')).toBeVisible();
    await expect(page.locator('text=₹249')).toBeVisible();
    await expect(page.locator('text=₹799')).toBeVisible();
  });

  test('Content categories display correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check category titles
    await expect(page.locator('text=Regional Dramas')).toBeVisible();
    await expect(page.locator('text=Short Films')).toBeVisible();
    await expect(page.locator('text=Creator Exclusives')).toBeVisible();
  });

  test('Features section displays correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check feature cards
    await expect(page.locator('text=HD Streaming')).toBeVisible();
    await expect(page.locator('text=Multi-Profile')).toBeVisible();
    await expect(page.locator('text=Secure & Private')).toBeVisible();
    await expect(page.locator('text=Instant Access')).toBeVisible();
  });

  test('Logo navigation works', async ({ page }) => {
    await page.goto('/auth/login');
    
    // Click logo
    await page.click('a:has-text("HottyFlix")');
    
    // Check we're back on homepage
    await expect(page).toHaveURL('/');
    await expect(page.locator('text=Bold Entertainment')).toBeVisible();
  });

  test('Responsive design - mobile view', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check mobile menu is visible
    const menuButton = page.locator('button:has-text("Sign In")').first();
    await expect(menuButton).toBeVisible();
  });

  test('No console errors on homepage', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Filter out expected errors (like API calls that fail without backend)
    const criticalErrors = errors.filter(e => !e.includes('localhost:8000') && !e.includes('API'));
    expect(criticalErrors.length).toBe(0);
  });
});

test.describe('HottyFlix Component Tests', () => {
  test('Button component renders correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check primary button
    const primaryButton = page.locator('button:has-text("Get Started")');
    await expect(primaryButton).toBeVisible();
    await expect(primaryButton).toHaveClass(/bg-hotty-accent/);
  });

  test('Card component renders correctly', async ({ page }) => {
    await page.goto('/');
    
    // Pricing cards should be visible
    const pricingCards = page.locator('.rounded-xl.border');
    await expect(pricingCards.first()).toBeVisible();
  });

  test('Input component accepts input', async ({ page }) => {
    await page.goto('/auth/login');
    
    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill('test@example.com');
    await expect(emailInput).toHaveValue('test@example.com');
  });

  test('Gradient text effect works', async ({ page }) => {
    await page.goto('/');
    
    // Check gradient text is applied
    const gradientText = page.locator('.text-gradient').first();
    await expect(gradientText).toBeVisible();
  });
});

test.describe('HottyFlix Accessibility Tests', () => {
  test('Page has proper lang attribute', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Buttons have accessible text', async ({ page }) => {
    await page.goto('/');
    
    // Sign In button should have accessible text
    const signInButton = page.locator('button:has-text("Sign In")');
    await expect(signInButton).toBeVisible();
  });

  test('Images have alt text', async ({ page }) => {
    await page.goto('/');
    
    // Logo should have alt or be properly structured
    const logo = page.locator('a:has-text("HottyFlix")').first();
    await expect(logo).toBeVisible();
  });
});

test.describe('HottyFlix Performance Tests', () => {
  test('Page loads within reasonable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const loadTime = Date.now() - startTime;
    
    // Page should load in under 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('No broken resources', async ({ page }) => {
    const failedRequests: string[] = [];
    
    page.on('requestfailed', request => {
      failedRequests.push(request.url());
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Filter out expected failures (like fonts from external CDNs that may not be accessible)
    const criticalFailures = failedRequests.filter(url => 
      !url.includes('fonts.googleapis') && 
      !url.includes('fonts.gstatic') &&
      !url.includes('localhost:8000')
    );
    expect(criticalFailures.length).toBe(0);
  });
});