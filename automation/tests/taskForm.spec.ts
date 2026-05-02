import { test, expect } from '@playwright/test';
import { TaskFormPage } from './pages/taskForm';
import { validFormData } from './helpers/formHelper';

test.describe('Task Form - Functional Test', () => {

    test('✅ Submit valid form', async ({ page }) => {
        const form = new TaskFormPage(page);

        page.on('dialog', async dialog => {
            expect(dialog.message()).toContain('The form has been submitted!');
            await dialog.accept();
        });

        await form.goto();
        await form.fillBasicForm(validFormData);
        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();
    });

});

// =======================
// NEGATIVE TEST
// =======================

test.describe('Task Form - Negative Test', () => {

    test('❌ Submit without fullname', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            email: validFormData.email,
            contact: validFormData.contact,
            dob: validFormData.dob
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const isValid = await page
            .locator('#fullName')
            .evaluate((el: HTMLInputElement) => el.checkValidity());

        expect(isValid).toBe(false);
    });

    test('❌ Submit without email', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            fullName: validFormData.fullName,
            contact: validFormData.contact,
            dob: validFormData.dob
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const isValid = await page
            .locator('#email')
            .evaluate((el: HTMLInputElement) => el.checkValidity());

        expect(isValid).toBe(false);
    });

    test('❌ Submit without contact', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            fullName: validFormData.fullName,
            email: validFormData.email,
            dob: validFormData.dob
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const isValid = await page
            .locator('#contactNumber')
            .evaluate((el: HTMLInputElement) => el.checkValidity());

        expect(isValid).toBe(false);
    });

    test('❌ Submit without dob', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            fullName: validFormData.fullName,
            email: validFormData.email,
            contact: validFormData.contact
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const isValid = await page
            .locator('#dob')
            .evaluate((el: HTMLInputElement) => el.checkValidity());

        expect(isValid).toBe(false);
    });

    test('❌ Submit without passport', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm(validFormData);
        await form.agreeTerms();
        await form.submit();

        const isValid = await page
            .locator('#passport')
            .evaluate((el: HTMLInputElement) => el.checkValidity());

        expect(isValid).toBe(false);
    });

    test('❌ Submit without terms agreement', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm(validFormData);
        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.submit();

        await expect(page.locator('#terms')).toBeChecked({ checked: false });
    });


    test('❌ Invalid email format', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            ...validFormData,
            email: 'invalid-email'
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const message = await page
            .locator('#email')
            .evaluate((el: HTMLInputElement) => el.validationMessage);

        expect(message).toContain('@');
    });

    test('❌ Invalid contact - contains letters', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            ...validFormData,
            contact: 'abcde12345'
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const message = await page
            .locator('#contactNumber')
            .evaluate((el: HTMLInputElement) => el.validationMessage);

        expect(message.length).toBeGreaterThan(0);
    });

    test('❌ Invalid contact - too short', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({
            ...validFormData,
            contact: '+62123'
        });

        await form.uploadPassport('tests/fixtures/sample.pdf');
        await form.agreeTerms();
        await form.submit();

        const message = await page
            .locator('#contactNumber')
            .evaluate((el: HTMLInputElement) => el.validationMessage);

        expect(message.length).toBeGreaterThan(0);
    });


    // test('❌ Invalid DOB - future date', async ({ page }) => {
    //     const form = new TaskFormPage(page);

    //     const futureDate = '2100-01-01';

    //     await form.goto();
    //     await form.fillBasicForm({
    //         ...validFormData,
    //         dob: futureDate
    //     });

    //     await form.uploadPassport('tests/fixtures/sample.pdf');
    //     await form.agreeTerms();
    //     await form.submit();

    //     const message = await page
    //         .locator('#dob')
    //         .evaluate((el: HTMLInputElement) => el.validationMessage);

    //     expect(message.length).toBeGreaterThan(0);
    // });

    // test('❌ Invalid DOB - too young', async ({ page }) => {
    //     const form = new TaskFormPage(page);

    //     const tooYoungDate = '2020-01-01'; // adjust sesuai rule minimal umur

    //     await form.goto();
    //     await form.fillBasicForm({
    //         ...validFormData,
    //         dob: tooYoungDate
    //     });

    //     await form.uploadPassport('tests/fixtures/sample.pdf');
    //     await form.agreeTerms();
    //     await form.submit();

    //     const message = await page
    //         .locator('#dob')
    //         .evaluate((el: HTMLInputElement) => el.validationMessage);

    //     expect(message.length).toBeGreaterThan(0);
    // });

});


// =======================
// SECURITY TEST
// =======================

test.describe('Task Form - Security Test', () => {

    test('🔐 XSS should not execute (script tag)', async ({ page }) => {
        const form = new TaskFormPage(page);

        let dialogTriggered = false;

        page.on('dialog', () => {
            dialogTriggered = true;
        });

        await form.goto();

        const payload = '<script>alert(1)</script>';

        await page.fill('#comments', payload);
        await page.click('button[type="submit"]');

        // cek alert tidak jalan
        expect(dialogTriggered).toBe(false);

        // cek script tidak masuk ke DOM sebagai executable
        const content = await page.locator('#comments').inputValue();
        expect(content).toContain('<script>');
    });

    test('🔐 XSS should not execute (img onerror)', async ({ page }) => {
        const form = new TaskFormPage(page);

        let dialogTriggered = false;

        page.on('dialog', () => {
            dialogTriggered = true;
        });

        await form.goto();

        const payload = '<img src=x onerror=alert(1)>';

        await page.fill('#comments', payload);
        await page.click('button[type="submit"]');

        expect(dialogTriggered).toBe(false);
    });

    test('🔐 XSS should not execute (svg payload)', async ({ page }) => {
        const form = new TaskFormPage(page);

        let dialogTriggered = false;

        page.on('dialog', () => {
            dialogTriggered = true;
        });

        await form.goto();

        const payload = '<svg/onload=alert(1)>';

        await page.fill('#comments', payload);
        await page.click('button[type="submit"]');

        expect(dialogTriggered).toBe(false);
    });

    test('🔐 HTML should not execute', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();

        const payload = '<script>window.hacked = true</script>';

        await page.fill('#comments', payload);
        await form.submit();

        const hacked = await page.evaluate(() => (window as any).hacked);

        expect(hacked).toBeUndefined();
    });

});

// =======================
// UX TEST
// =======================

test.describe('Task Form - UX Test', () => {

    test('🔄 Reset form clears input', async ({ page }) => {
        const form = new TaskFormPage(page);

        await form.goto();
        await form.fillBasicForm({ fullName: 'Ridwan' });

        await form.reset();

        await expect(form.fullName).toHaveValue('');
    });

});