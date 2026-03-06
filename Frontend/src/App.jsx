import {useState} from 'react';
import axios from 'axios';
import './App.css';
function App() {
  const [text,setText]=useState("Sanjith Hegde");
  const [videos,setVideo]=useState([]);

  const  getVideo=async()=>{
    const response=await axios.post("https://youtube-mood-recommendation.onrender.com/mood",{text:text});
    setVideo(response.data);
  };
  return(
    <div className="App">
      <h1>Mood Based Video Recommendor</h1>
      <input placeholder="How is yout mood today?" value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={getVideo}>Predict</button>
      
      <div className="video">
        {videos.map((video)=>(
          <iframe width="1057" 
          key={video.id.videoId} 
          height="529" 
          src={`https://www.youtube.com/embed/${video.id.videoId}`} 
          title="video"
          ></iframe>
        ))}
      </div>
      </div>
  )
}
export default App;
