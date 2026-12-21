// load catalog in node
const fs=require('fs');global.window=global;
eval(fs.readFileSync(__dirname+'/../../data.js','utf8'));
eval(fs.readFileSync(__dirname+'/../../extras.js','utf8'));
module.exports=window.CATALOG;
