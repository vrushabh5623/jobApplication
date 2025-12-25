import {BsSearch} from 'react-icons/bs'
import {Component} from 'react'
import './index.css'

class SearchIcon extends Component {
  onSearchBtn = () => {
    const {onSearchBtnClick} = this.props
    if (onSearchBtnClick) {
      onSearchBtnClick()
    }
  }

  render() {
    const {onSearch} = this.props

    return (
      <div className="job-main-container">
        <div className="serach-input-container">
          <input
            type="search"
            placeholder="search"
            className="serach-input"
            onChange={event => onSearch(event.target.value)}
          />
          <button
            type="button"
            className="btn-container"
            onClick={this.onSearchBtn}
            data-testid="searchButton"
          >
            <BsSearch className="search-icon" />
          </button>
        </div>
      </div>
    )
  }
}

export default SearchIcon
