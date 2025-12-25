import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import FilterItem from '../FilterItem'
import JobDetails from '../JobDetails'
import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Jobs extends Component {
  state = {
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
    bio: {},
    apiStatus: apiStatusConstant.success,
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      this.setState({
        bio: {
          profileImageUrl: data.profile_details.profile_image_url,
          name: data.profile_details.name,
          shortBio: data.profile_details.short_bio,
        },
        apiStatus: apiStatusConstant.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstant.failure})
    }
  }

  onFilterChange = (employmentTypes, salaryRange) => {
    this.setState({
      selectedEmploymentTypes: employmentTypes,
      selectedSalaryRange: salaryRange,
    })
  }

  renderFailure = () => (
    <div className="render-failure-div">
      <Link to="/jobs">
        <button className="btn" type="button">
          Retry
        </button>
      </Link>
    </div>
  )

  renderSuccess = () => {
    const {bio} = this.state
    return (
      <div className="bg-info-image">
        <img src={bio.profileImageUrl} alt="profile" className="bio-image" />
        <h1 className="bio-head">{bio.name}</h1>
        <p className="bio-para">{bio.shortBio}</p>
      </div>
    )
  }

  renderResult = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstant.initial:
        return null
      case apiStatusConstant.success:
        return this.renderSuccess()
      case apiStatusConstant.failure:
        return this.renderFailure()
      default:
        return null
    }
  }

  render() {
    const {selectedEmploymentTypes, selectedSalaryRange} = this.state
    const {employmentTypesListQs, salaryRangesList} = this.props

    return (
      <div className="job-bg-container">
        <Header />

        <div className="detail-container">
          {/* FILTERS */}
          <div className="filters-container">
            {/* BIO */}
            {this.renderResult()}

            <hr />

            {/* EMPLOYMENT TYPES */}
            <h1 className="type-para">Type of Employment</h1>
            <ul className="un-list">
              {employmentTypesListQs.map(item => (
                <FilterItem
                  key={item.employmentTypeId}
                  type="EMPLOYMENT"
                  item={item}
                  selectedEmploymentTypes={selectedEmploymentTypes}
                  selectedSalaryRange={selectedSalaryRange}
                  onFilterChange={this.onFilterChange}
                />
              ))}
            </ul>

            <hr />

            {/* SALARY RANGE */}
            <h1 className="type-para">Salary Range</h1>
            <ul className="un-list">
              {salaryRangesList.map(item => (
                <FilterItem
                  key={item.salaryRangeId}
                  type="SALARY"
                  item={item}
                  selectedEmploymentTypes={selectedEmploymentTypes}
                  selectedSalaryRange={selectedSalaryRange}
                  onFilterChange={this.onFilterChange}
                />
              ))}
            </ul>
          </div>

          {/* JOB LIST */}
          <JobDetails
            employmentTypes={selectedEmploymentTypes}
            salaryRange={selectedSalaryRange}
          />
        </div>
      </div>
    )
  }
}

export default Jobs
