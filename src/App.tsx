import React from 'react'
import ProductHeader from './components/ProductHeader'
import ProductBody from './components/ProductBody'
// import UploadFile from './components/UploadFile'
// import UploadImg from './components/UploadImg'

export default function App() {
  return (
    <div>
      {/* <UploadFile></UploadFile>
      <UploadImg></UploadImg> */}
      <ProductHeader></ProductHeader>
      <ProductBody></ProductBody>
    </div>
  )
}
