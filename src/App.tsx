import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

const API_KEY="htbtBhuU0gJV6GPZxCc1fG3cdUnWeged95t7jnWnjEthdINc9bsLbt8m"


interface VideoFile {
  link: string;
}

interface Video {
  id: number;
  video_files: VideoFile[];
}

const App = () => {
 
  const [video,settVideo] = useState<Video[]>([]);
  const [page,setPage] = useState(1);
  const [inpuQuery,setInputQuery] = useState("universe")

  const [query,setQuery] = useState("universe")
  const [isLoading,setIsLoading] = useState(false);



  const handleSearch = (e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
 
    settVideo([]);
    setPage(1);
    setQuery(inpuQuery);
    
  }

  const fetchImage = async()=>{
try {
  setIsLoading(true)

  const options = {
    headers:{
      Authorization: API_KEY
    }
  }

  const res = await axios.get(`https://api.pexels.com/videos/search?query=${query}&per_page=8&page=${page}`,options)
  console.log(res.data)
  settVideo(prev=>[
    ...prev,
    ...res.data.videos
  ])
  
} catch (error) {
  toast.error("Error fetching Videos")
  
}
finally{
  setIsLoading(false)
}

  }

  useEffect(()=>{

    fetchImage()

  },[query,page])
  console.log(video)


  return (

    <div>
      <h1 className='text-4xl font-bold text-green-400  text-center py-8' >Image Generator App</h1>

      <div className='w-full flex justify-center items-center ' >
        <form onSubmit={handleSearch} >
          <input  
          value={inpuQuery}
          onChange={(e)=>setInputQuery(e.target.value)}
          className='  border-white-400 p-2 rounded-l-xl '  type="text" placeholder='Search Photos ...' required  />
          <button className='bg-blue-600 px-2 py-3 overflow-hidden rounded-r-xl ' >Search</button>
        </form>
      </div>
  {/* display search query */}

<h3 className='text-2xl font-bold text-blue-400  text-center py-8' >
  Search Results for : <span className='text-red-400 ' >{query}</span>
</h3>
      <div className='w-full flex justify-center flex-col  p-4  items-center ' >

{
  isLoading && <h1 className='text-2xl font-bold text-green-400  text-center py-8' >Loading...</h1>
}
{
  !isLoading && video.length === 0 && <h1 className='text-2xl font-bold text-green-400  text-center py-8' >No Videos Found</h1>
}
      <div className="images grid grid-cols-4 gap-16   p-4 mt-5  ">

{video.map((_video,indx)=>(
  <div key={indx} className='w-75 h-75    '  >



    
    <video controls className='w-full h-full rounded-2xl object-cover ' >
      <source src={_video.video_files[0].link} type="video/mp4" />
    </video>



    




  

  </div>
))}



</div>

<div className='w-full mt-4 flex justify-center items-center' >
  <button 
  onClick={()=>setPage(page+1)}
  className='bg-green-400 p-3 text-black rounded-lg text-center cursor-pointer  ' >
    Load more
  </button>
</div>

      </div>

    

    </div>
   

  )
}

export default App