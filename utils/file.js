const fs = require('fs').promises;

const filePath = './database.json';

async function readDate()
{
    try
    {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);

    }
    catch (error){
    console.error("Error reading file:", error );
    }
}
async function writeDate(data)
{
    try
    {
         await fs.readFile(filePath, JSON.stringify(data, null, 2));
        return JSON.parse(data);

    }
    catch (error){
    console.error("Error reading file:", error );
    

    }
}

module.exports = 
{

    readDate,
    writeDate
}

