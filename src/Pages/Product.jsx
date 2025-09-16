// import React, { useContext } from 'react'
// import { ShopContext } from '../Context/ShopContext'
// import { useParams } from 'react-router-dom'
// import BreadCrums from '../Components/BreadCrums/BreadCrums'
// import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'

// const Product = () => {
//   const {all_product} = useContext(ShopContext)
//   const {productId} = useParams()
//   const product = all_product.find((e)=> e.id === productId)
//   return (
//     <div>
//       <BreadCrums product={product}/>
//       <ProductDisplay product={product}/>
//     </div>
//   )
// }

// export default Product


import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import BreadCrums from '../Components/BreadCrums/BreadCrums'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
import Description from '../Components/Description/Description'
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts'

const Product = () => {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()

  // convert productId string → number
  const product = all_product.find((e) => e.id === Number(productId))

  if (!product) {
    return <h2>Product not found</h2>
  }

  return (
    <div>
      <BreadCrums product={product} />
      <ProductDisplay product={product} />
      <Description/>
      <RelatedProducts/>
    </div>
  )
}

export default Product
