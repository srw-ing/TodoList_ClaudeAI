import { test, expect } from '@playwright/test';

test.describe('TodoList App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display welcome screen for first-time users', async ({ page }) => {
    // Check for onboarding elements
    await expect(page.getByRole('heading', { name: 'Welcome to TodoList!' })).toBeVisible();
    await expect(page.getByText('Your personal task manager')).toBeVisible();
    await expect(page.getByText('Create Tasks')).toBeVisible();
    await expect(page.getByText('Complete Tasks')).toBeVisible();
    await expect(page.getByText('Focus Mode')).toBeVisible();
    await expect(page.getByText('Organize')).toBeVisible();
  });

  test('should display personalized greeting', async ({ page }) => {
    const greeting = page.getByRole('heading', { level: 2 });
    const text = await greeting.textContent();
    expect(text).toMatch(/Good (morning|afternoon|evening)!/);
  });

  test('should display all stat cards', async ({ page }) => {
    await expect(page.getByText('Due Today')).toBeVisible();
    await expect(page.getByText('Overdue')).toBeVisible();
    await expect(page.getByText('Upcoming')).toBeVisible();
    await expect(page.getByText('Done Today')).toBeVisible();
  });

  test('should create a new task', async ({ page }) => {
    // Click "Add Task" or "Create Your First Task" button
    const addButton = page.getByRole('button', { name: /Add Task|Create Your First Task/i });
    await addButton.click();

    // Fill in task details
    await page.getByPlaceholder('Task title').fill('Buy groceries');
    await page.getByPlaceholder('Description (optional)').fill('Milk, eggs, bread');

    // Select priority
    await page.locator('button:has-text("Medium")').first().click();
    await page.getByText('High', { exact: true }).click();

    // Save task
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Verify task appears in list
    await expect(page.getByText('Buy groceries')).toBeVisible();
  });

  test('should complete a task', async ({ page }) => {
    // Create a task first
    await page.getByRole('button', { name: /Add Task/i }).click();
    await page.getByPlaceholder('Task title').fill('Test task');
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Wait for task to appear
    await expect(page.getByText('Test task')).toBeVisible();

    // Click checkbox to complete
    const checkbox = page.locator('button[role="checkbox"]').first();
    await checkbox.click();

    // Verify completion toast
    await expect(page.getByText('Task completed')).toBeVisible();
  });

  test('should navigate between pages', async ({ page }) => {
    // Navigate to Upcoming
    await page.getByRole('link', { name: 'Upcoming' }).click();
    await expect(page.getByRole('heading', { name: 'Upcoming' })).toBeVisible();

    // Navigate to History
    await page.getByRole('link', { name: 'History' }).click();
    await expect(page.getByRole('heading', { name: 'History' })).toBeVisible();

    // Navigate to Settings
    await page.getByRole('link', { name: 'Settings' }).click();
    await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();

    // Navigate back to Today
    await page.getByRole('link', { name: 'Today' }).click();
    await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
  });

  test('should add task to Top 3 focus', async ({ page }) => {
    // Create a task
    await page.getByRole('button', { name: /Add Task/i }).click();
    await page.getByPlaceholder('Task title').fill('Important task');
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Wait for task
    await expect(page.getByText('Important task')).toBeVisible();

    // Hover over task to reveal star button
    const taskCard = page.locator('text=Important task').locator('..');
    await taskCard.hover();

    // Click star button
    const starButton = taskCard.getByRole('button', { name: /Top 3/i });
    await starButton.click();

    // Verify toast
    await expect(page.getByText('Added to Top 3')).toBeVisible();
  });

  test('should edit a task', async ({ page }) => {
    // Create a task
    await page.getByRole('button', { name: /Add Task/i }).click();
    await page.getByPlaceholder('Task title').fill('Original title');
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Wait for task
    await expect(page.getByText('Original title')).toBeVisible();

    // Open edit menu
    const taskCard = page.locator('text=Original title').locator('..');
    await taskCard.hover();
    await taskCard.getByRole('button', { name: '' }).click(); // Three dots menu

    // Click Edit
    await page.getByRole('menuitem', { name: 'Edit' }).click();

    // Edit title
    const titleInput = page.getByPlaceholder('Task title');
    await titleInput.clear();
    await titleInput.fill('Updated title');
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Verify update
    await expect(page.getByText('Updated title')).toBeVisible();
    await expect(page.getByText('Task updated')).toBeVisible();
  });

  test('should delete a task', async ({ page }) => {
    // Create a task
    await page.getByRole('button', { name: /Add Task/i }).click();
    await page.getByPlaceholder('Task title').fill('Task to delete');
    await page.getByRole('button', { name: 'Save Task' }).click();

    // Wait for task
    await expect(page.getByText('Task to delete')).toBeVisible();

    // Open delete menu
    const taskCard = page.locator('text=Task to delete').locator('..');
    await taskCard.hover();
    await taskCard.getByRole('button', { name: '' }).click();

    // Click Delete
    await page.getByRole('menuitem', { name: 'Delete' }).click();

    // Verify deletion
    await expect(page.getByText('Task deleted')).toBeVisible();
    await expect(page.getByText('Task to delete')).not.toBeVisible();
  });

  test('should create category in Settings', async ({ page }) => {
    // Navigate to Settings
    await page.getByRole('link', { name: 'Settings' }).click();

    // Fill category name
    await page.getByPlaceholder('New category name').fill('Work');

    // Select a color (blue)
    await page.locator('button[style*="rgb(59, 130, 246)"]').click();

    // Click plus button to create
    await page.getByRole('button', { name: '' }).first().click();

    // Verify category created
    await expect(page.getByText('Work')).toBeVisible();
  });

  test('should show empty state on Upcoming page', async ({ page }) => {
    // Navigate to Upcoming
    await page.getByRole('link', { name: 'Upcoming' }).click();

    // Check for empty state
    await expect(page.getByText('No upcoming tasks')).toBeVisible();
    await expect(page.getByText('Tasks with future due dates will appear here')).toBeVisible();
  });

  test('should show empty state on History page', async ({ page }) => {
    // Navigate to History
    await page.getByRole('link', { name: 'History' }).click();

    // Check for empty state
    await expect(page.getByText('No completed tasks yet')).toBeVisible();
    await expect(page.getByText('Complete some tasks to build your history')).toBeVisible();
  });

  test('should display Quick Tip in sidebar', async ({ page }) => {
    await expect(page.getByText('Quick Tip')).toBeVisible();
    await expect(page.getByText('Use the star icon to mark your Top 3 focus')).toBeVisible();
  });

  test('should show sidebar branding', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'TodoList' })).toBeVisible();
    await expect(page.getByText('Stay organized')).toBeVisible();
  });
});
