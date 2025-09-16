// import React from 'react'
// import './BreadCrums.css'
// import arrow_icon from "../../assets/arrow_icon.png"
// const Bredcrums = (props) => {
// const {product} = props;
//   return (
//     <div className='bredcrums'>
// Home <img src={arrow_icon} alt="" height="10px"/> SHOP <img src={arrow_icon} alt="" height="10px" />{product.category} <img src={arrow_icon} alt="" height="10px" /> {product.name} 
//     </div>
//   )
// }

// export default BreadCrums


import React from 'react'
import './BreadCrums.css'
import arrow_icon from "../../assets/arrow_icon.png"

const BreadCrums = ( props ) => {
    const {product} = props;
  return (
    <div className='breadcrums'>
      Home <img src={arrow_icon} alt="" height="10px" /> SHOP 
      {product?.category && (
        <>
          <img src={arrow_icon} alt="" height="10px" /> {product.category}
        </>
      )}
      {product?.name && (
        <>
          <img src={arrow_icon} alt="" height="10px" /> {product.name}
        </>
      )}
    </div>
  )
}

export default BreadCrums;
