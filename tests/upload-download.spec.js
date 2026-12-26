const ExcelJs= require('exceljs');
const {test, expect, request} = require('@playwright/test');

async function writeExcelTest(searhText,filePath,replaceTest,change)

{
    
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet,searhText);        
    const cell = worksheet.getCell(output.row,output.column+change.colChange);
    cell.value = replaceTest;
    await workbook.xlsx.writeFile(filePath);

}

async function readExcel(worksheet,searhText)
{
    let output = {row:-1,column:-1};
    worksheet.eachRow((row,rowNumber)=>
            {
                row.eachCell((cell, columnNumber)=>
                    {
                        if(cell.value===searhText)
                        {
                            output.row = rowNumber;
                            output.column= columnNumber;
                        }
                    })
            })
            return output;
}

test("Upload download xls validation", async({page})=>
{
    const textSearch = "Mango" ;
    const value = '350' ;
    const filePath = '/Users/meghanajadav.n/Downloads/download.xlsx';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole("button",{name: 'Download'}).click();
    const dl = await downloadPromise;
    await dl.saveAs(filePath);
    await writeExcelTest(textSearch,filePath,value,{rowChange:0, colChange:2});
    await page.locator("#fileinput").setInputFiles(filePath);
    //locator of the text Mango -> page.getByText(textSearch)
    //getting the desired row where mango is present
    const desiredRow = await page.getByRole("row").filter({has: page.getByText(textSearch)});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(value);


});
