import {Component} from 'react'
import './index.css'

class FilterItem extends Component {
  onEmploymentChange = isChecked => {
    const {item, selectedEmploymentTypes, selectedSalaryRange, onFilterChange} =
      this.props

    const updatedList = isChecked
      ? [...selectedEmploymentTypes, item.employmentTypeId]
      : selectedEmploymentTypes.filter(id => id !== item.employmentTypeId)

    onFilterChange(updatedList, selectedSalaryRange)
  }

  onSalaryChange = () => {
    const {item, selectedEmploymentTypes, onFilterChange} = this.props

    onFilterChange(selectedEmploymentTypes, item.salaryRangeId)
  }

  render() {
    const {type, item, selectedEmploymentTypes, selectedSalaryRange} =
      this.props

    return (
      <li className='input-container'>
        <label className='label'>
          {type === 'EMPLOYMENT' ? (
            <input
              type='checkbox'
              checked={selectedEmploymentTypes.includes(item.employmentTypeId)}
              onChange={e => this.onEmploymentChange(e.target.checked)}
            />
          ) : (
            <input
              type='radio'
              name='salary'
              checked={selectedSalaryRange === item.salaryRangeId}
              onChange={this.onSalaryChange}
            />
          )}
          {item.label}
        </label>
      </li>
    )
  }
}

export default FilterItem
