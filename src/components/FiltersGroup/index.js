import './index.css'

const FiltersGroup = props => {
  const {
    categoryOptions,
    ratingsList,
    activeCategoryId,
    activeRatingId,
    changeCategory,
    changeRating,
    clearFilters,
  } = props

  const onClickCategory = id => {
    changeCategory(id)
  }

  const onClickRating = id => {
    changeRating(id)
  }

  return (
    <div className="filters-group-container">
      <h1>Category</h1>

      <ul className="category-list">
        {categoryOptions.map(eachCategory => (
          <li key={eachCategory.categoryId}>
            <p
              className={
                activeCategoryId === eachCategory.categoryId
                  ? 'active-category'
                  : 'category-name'
              }
              onClick={() => onClickCategory(eachCategory.categoryId)}
            >
              {eachCategory.name}
            </p>
          </li>
        ))}
      </ul>

      <h1 className="filters-heading">Rating</h1>

      <ul className="rating-list">
        {ratingsList.map(eachRating => (
          <li key={eachRating.ratingId}>
            <button
              type="button"
              className={
                activeRatingId === eachRating.ratingId
                  ? 'active-rating'
                  : 'rating-button'
              }
              onClick={() => onClickRating(eachRating.ratingId)}
            >
              <img
                src={eachRating.imageUrl}
                alt={`rating ${eachRating.ratingId}`}
                className="rating-image"
              />
              <span>& Up</span>
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="clear-filters-button"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
