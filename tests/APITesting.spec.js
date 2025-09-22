const {test,expect} = require ('@playwright/test');

test('Mock GET/POST Response' , async ({page}) => {

    await page.route('https://jsonplaceholder.typicode.com/posts' , async route => {

        await route.fulfill({
            status : 404,
            contentType : 'application/json',
            body : JSON.stringify([{title : 'Mocked Test' , id : 1}])
        });
    });

    // 2) Open the page that calls the API

    await page.goto('https://jsonplaceholder.typicode.com/posts');

    // 3) Validate the fake API

    const text = await page.locator('body').innerText();
    await expect(text).toContain('Mocked Test');

});

    // 1) GET  - Fetch all posts

    test('GET' , async ({request}) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/posts');
        expect(response.status()).toBe(200);

        const body = await response.json();
        console.log("Total posts Fetched:" , body.length);
        expect(body.length).toBeGreaterThan(0);
        
    });

    // 2) POST - Create a new post with data

    test('POST' , async ({request}) => {
        const response = await request.post('https://jsonplaceholder.typicode.com/posts' , {
            data : {
                title : "QA Automation with Playwright",
                body : "This post is created to learn API Testing",
                userId : 171   // you can set any custom user id
            }
        });

        expect(response.status()).toBe(201); // created
        const body = await response.json();
        console.log('Created Post ID:' , body.id);
        expect(body).toHaveProperty('id');
        expect(body.title).toBe('QA Automation with Playwright');

    });

    // 3) PUT   -> Upadte an existing post with data's

    test('PUT', async ({request}) => {
        const response = await request.put('https://jsonplaceholder.typicode.com/posts/1' , {
            data : {
                id : 1,
                title : "Learning Playwight With Javascript",
                body : "We were using Javscript for Playwright",
                userID : 171
            }
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log('Updated post Title:', body.title);
        expect(body.title).toBe('Learning Playwight With Javascript')
    });

    // 4) DELETE   -> Delete a post

    test('Delete' , async ({request}) => {
        const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
        expect(response.status()).toBe(200);
        console.log('Post deleted successfully');
    });
