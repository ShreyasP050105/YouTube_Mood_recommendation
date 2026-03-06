const express=require('express');
const axios=require('axios');
const Sentiment=require('sentiment');
require('dotenv').config();

const router=express.Router();
const sentiment=new Sentiment();

function detectMood(text){
    const score=sentiment.analyze(text).score;
    if(score > 2){
        return 'happy';
    }
    else if(score < -2){
        return 'sad';
    }
    return "relaxed";
}
router.post("/",async(req,res)=>{
    const mood=detectMood(req.body.text);
    const YOUTUBE_API=process.env.API_KEY;
    console.log("Detected mood:", mood);
    const query = {
    happy: "bollywood party songs",
    sad: "very sad hindi songs heart broken",
    relaxed: "lofi chill beats relaxing music"
};

    const url=`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query[mood]}&key=${YOUTUBE_API}&maxResults=5&type=video&videoCategoryId=10&order=relevance&videoEmbeddable=true`
    const response=await axios.get(url);
    res.json(response.data.items);
});
module.exports=router;