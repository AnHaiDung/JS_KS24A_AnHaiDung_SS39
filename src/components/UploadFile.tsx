import axios from 'axios';
import React from 'react'
import {useState, type ChangeEvent} from "react"

export default function UploadFile() {
    const [file,setFile] = useState<File |null>(null)
    const [img, setImg] = useState("")
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
          setFile(e.target.files[0]);
        }
        
    }
    async function handleClick(){
      if (!file) {
        console.log("vui long chon file");
        return
      }
      const data = new FormData()
      data.append("file",file)
      data.append("upload_preset", "update")
      data.append("cloud_name", "dzpyhb4rc")
      try {
          const res = await axios.post("https://api.cloudinary.com/v1_1/dzpyhb4rc/image/upload",data)
          console.log(res);
          setImg(res.data.secure_url)
      } catch (error) {
        console.log(error);
        
      }
    }
  return (
    <div>
        <input type="file" onChange={handleChange} />
        <br />
        <button onClick={handleClick}>Upload</button>
        <img src={img} alt="" />
    </div>
  )
}
