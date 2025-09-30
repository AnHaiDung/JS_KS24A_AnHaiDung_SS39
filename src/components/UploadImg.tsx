import axios from 'axios';
import React from 'react'
import {useState, type ChangeEvent} from "react"

export default function UploadImg() {
    const [file,setFile] = useState<File[]>([])
    const [imgs, setImgs] = useState<string[]>([])
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
          setFile(Array.from(e.target.files));
        }
        
    }
    async function handleClick(){
      if (file?.length===0) {
        console.log("vui long chon file");
        return
      }
      
      try {
        const uploadPromises = file.map(async (file)=>{
        const data = new FormData()
        data.append("file",file)
        data.append("upload_preset", "update")
        data.append("cloud_name", "dzpyhb4rc");
        const res = await axios.post("https://api.cloudinary.com/v1_1/dzpyhb4rc/image/upload",data)
            return res.data.secure_url;    
        });

        const urls = await Promise.all(uploadPromises);
        setImgs(urls)
      } catch (error) {
        console.log(error);
        
      }
          
    }
  return (
    <div>
      <input type="file" multiple onChange={handleChange} accept="image/*" />
      <br />
      <button onClick={handleClick}>Upload</button>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {imgs.map((url, i) => (
          <img key={i} src={url} alt={`Ảnh ${i + 1}`} width={150} />
        ))}
      </div>
    </div>
  )
}
