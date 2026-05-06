import { test } from '@playwright/test';
import { generateTest } from '../ai/testAgent';

test('AI generates Playwright test', async () => {
    const result = await generateTest(
        'User logs in successfully'
    );

    console.log(result);

});