import React from 'react'
import './NewCollection.css'
import Item from '../Item/Item'
import new_collections from '../../assets/newCollection'  // ✅ import your data

const NewCollection = () => {
  return (
    <div className='newCollection'>
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className='collections'>
        {new_collections.map((item, i) => (
          <Item 
            key={i} 
            id={item.id} 
            name={item.name} 
            image={item.image} 
            new_price={item.new_price} 
            old_price={item.old_price} 
          />
        ))}
      </div>
    </div>
  )
}

export default NewCollection
