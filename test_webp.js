import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

async function testWebP() {
    try {
        // Authenticate first (need a token)
        // Login as the user we created earlier
        // We actually need to register/login again or hardcode if we knew a valid token.
        // Let's just login with the test user from before if possible, or create new.
        const email = `test_webp_${Date.now()}@example.com`;
        const password = 'password123';

        await axios.post('http://localhost:5000/api/auth/register', {
            name: 'WebP Test',
            email,
            password
        }).catch(() => { }); // Ignore if exists

        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email,
            password
        });
        const token = loginRes.data.accessToken;

        // Create dummy webp (just a text file with .webp extension is enough to pass multer, 
        // but might fail "Image.open" if we were using it. 
        // BUT we disabled Image.open in app.py. So it should pass hash logic.)
        fs.writeFileSync('test.webp', 'fake webp content');

        const form = new FormData();
        form.append('image', fs.createReadStream('test.webp'));

        console.log("Uploading test.webp...");
        const res = await axios.post('http://localhost:5000/api/predict/disease', form, {
            headers: {
                ...form.getHeaders(),
                'Authorization': `Bearer ${token}`
            }
        });

        console.log("Success:", res.data);

    } catch (error) {
        console.error("Failed:", error.response ? error.response.data : error.message);
    }
}

testWebP();
