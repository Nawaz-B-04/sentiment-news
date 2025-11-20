const cron = require('node-cron');
const axios = require('axios');

module.exports = ()=>{
  (async ()=>{
    try{
      await axios.post('http://localhost:5000/api/news/refresh');
      console.log("Initial scrape (NO DB) done");
    }catch(e){}
  })();

  cron.schedule("0 * * * *", async ()=>{
    console.log("Hourly scrape running...");
    try{
      await axios.post('http://localhost:5000/api/news/refresh');
    }catch(e){}
  });
};
