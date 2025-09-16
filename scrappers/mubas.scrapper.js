const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

const { CookieJar } = require('tough-cookie');
const { wrapper } = require('axios-cookiejar-support');

const BASE_URL = 'https://timetable.mubas.ac.mw/student-class';
const PDF_DOWNLOAD_URL = 'https://timetable.mubas.ac.mw/pdf';
const OUTPUT_DIR = 'timetables';
const DELAY_MS = 1000;

const jar = new CookieJar();
const client = wrapper(axios.create({
    jar, 
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
    }
}));


const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function getFreshToken() {
    try {
        const response = await client.get(BASE_URL);
        const $ = cheerio.load(response.data);
        const token = $('input[name="_token"]').val();
        return token;
    } catch (error) {
        console.error('❌ Failed to fetch a fresh token:', error.message);
        return null;
    }
}

async function downloadPdf(classCode, token) {
    const filePath = path.join(OUTPUT_DIR, `${classCode}.pdf`);
    console.log(`Downloading timetable for: ${classCode}`);

    try {
        const response = await client({
            method: 'POST',
            url: PDF_DOWNLOAD_URL,
            data: new URLSearchParams({
                _token: token,
                type: 'student_class',
                value: classCode
            }),
            headers: {
                'Referer': BASE_URL
            },
            responseType: 'stream'
        });
        
        const writer = fs.createWriteStream(filePath);
        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', () => {
                console.log(`✅ Successfully saved to ${filePath}`);
                resolve();
            });
            writer.on('error', (err) => {
                console.error(`❌ Error saving file for ${classCode}:`, err.message);
                reject(err);
            });
        });

    } catch (error) {
        console.error(`❌ Failed to download PDF for ${classCode}. Status: ${error.response?.status}. Message: ${error.message}`);
    }
}

async function main() {
    console.log('🚀 Starting the MUBAS timetable scraper (v4 - with session cookies)...');

    try {
        await fsPromises.mkdir(OUTPUT_DIR, { recursive: true });
        console.log(`- Output directory is ready at: ${OUTPUT_DIR}`);

        console.log('Fetching the list of all classes...');
        const initialResponse = await client.get(BASE_URL);
        const $ = cheerio.load(initialResponse.data);

        const classCodes = [];
        $('select[name="student_class"] option').each((i, el) => {
            const classCode = $(el).val();
            if (classCode) {
                classCodes.push(classCode);
            }
        });

        if (classCodes.length === 0) {
            console.error('❌ Could not find any class codes.');
            return;
        }
        console.log(`- Found ${classCodes.length} classes to download.`);

        for (let i = 0; i < classCodes.length; i++) {
            const classCode = classCodes[i];
            console.log(`\n--- Processing ${i + 1} of ${classCodes.length} (${classCode}) ---`);
            
            const token = await getFreshToken();
            if (!token) {
                console.log(`Could not get token for ${classCode}. Skipping.`);
                continue;
            }
            console.log('- Fetched new security token.');

            await downloadPdf(classCode, token);
            await delay(DELAY_MS);
        }

        console.log('\n🎉 All timetables have been downloaded successfully!');

    } catch (error) {
        console.error('\nAn unexpected error occurred during the main process:', error.message);
    }
}

main();