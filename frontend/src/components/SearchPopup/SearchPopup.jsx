import React, { useContext, useState } from 'react'
import './SearchPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const SearchPopup = ({setShowSearch}) => {

  const {food_list, url} = useContext(StoreContext)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredResults, setFilteredResults] = useState([])
  const navigate = useNavigate()

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase()
    setSearchQuery(query)
    
    if (query.trim() === "") {
      setFilteredResults([])
    } else {
      const results = food_list.filter(food => 
        food.name.toLowerCase().includes(query) || 
        food.description.toLowerCase().includes(query) ||
        food.category.toLowerCase().includes(query)
      )
      setFilteredResults(results)
    }
  }

  const handleSelectFood = (foodId) => {
    setShowSearch(false)
    setSearchQuery("")
    setFilteredResults([])
    // Navigate to home and scroll to the food (optional)
    navigate('/')
  }

  return (
    <div className='search-popup'>
      <div className="search-popup-container">
        <div className="search-popup-header">
          <h2>Search Foods</h2>
          <img onClick={() => setShowSearch(false)} src={assets.cross_icon} alt="close" className="search-close-btn" />
        </div>
        
        <div className="search-input-container">
          <input 
            type="text" 
            placeholder="Search by name, description, or category..." 
            value={searchQuery}
            onChange={handleSearch}
            autoFocus
            className="search-input"
          />
        </div>

        <div className="search-results">
          {filteredResults.length > 0 ? (
            <div className="results-list">
              {filteredResults.map((food) => (
                <div key={food._id} className="search-result-item" onClick={() => handleSelectFood(food._id)}>
                  <img src={`${url}/images/${food.image}`} alt={food.name} />
                  <div className="result-info">
                    <h4>{food.name}</h4>
                    <p>{food.description.substring(0, 50)}...</p>
                    <span className="result-price">₹{food.price}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : searchQuery.trim() !== "" ? (
            <div className="no-results">
              <p>No foods found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="search-placeholder">
              <p>Start typing to search for foods...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchPopup
