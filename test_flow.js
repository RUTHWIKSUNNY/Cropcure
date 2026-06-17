import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
// removed canvas import

// We need to create a test image again since I deleted it
import path from 'path';

async function testFlow() {
    try {
        // 1. Register/Login
        const email = `test${Date.now()}@example.com`;
        const password = 'password123';

        console.log(`1. Registering user ${email}...`);
        try {
            await axios.post('http://localhost:5000/api/auth/register', {
                name: 'Test User',
                email,
                password
            });
        } catch (e) {
            // Check if user exists or actual error
            console.log("Registration info:", e.response ? e.response.data : e.message);
        }

        console.log("2. Logging in...");
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email,
            password
        });

        const token = loginRes.data.accessToken;
        console.log("Login successful, Token:", token ? "Received" : "Missing");

        if (!token) throw new Error("No token received");

        // 3. Create Image
        const imagePath = 'flow_test_image.png';
        // Simple 1x1 png
        const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==', 'base64');
        fs.writeFileSync(imagePath, pngBuffer);

        // 4. Upload
        console.log("3. Uploading image...");
        const form = new FormData();
        form.append('image', fs.createReadStream(imagePath));

        const uploadRes = await axios.post('http://localhost:5000/api/predict/disease', form, {
            headers: {
                ...form.getHeaders(),
                'Authorization': `Bearer ${token}`
            }
        });

        console.log("Upload Response:", uploadRes.status, uploadRes.data);

    } catch (error) {
        console.error("Test Flow Failed:");
        if (error.response) {
            console.error(error.response.status);
            console.error(error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

testFlow();
