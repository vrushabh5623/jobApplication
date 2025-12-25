import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import SearchIcon from '../SearchIcon'
import JobCard from '../JobCard'
import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  progress: 'PROGRESS',
  failure: 'FAILURE',
}

class JobDetails extends Component {
  state = {
    jobList: [],
    searchContent: '',
    apiStatus: apiStatusConstant.initial,
  }

  componentDidMount() {
    this.getjobApi()
  }

  getjobApi = async () => {
    this.setState({apiStatus: apiStatusConstant.progress})

    const {employmentTypes, salaryRange} = this.props
    const {searchContent} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes}&minimum_package=${salaryRange}&search=${searchContent}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = data.jobs.map(eachItem => ({
        id: eachItem.id,
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        jobDescription: eachItem.job_description,
        packagePerAnum: eachItem.package_per_annum,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      this.setState({
        jobList: updatedData,
        apiStatus: apiStatusConstant.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstant.failure})
    }
  }

  onSearch = value => {
    this.setState({searchContent: value})
  }

  onSearchBtnClick = () => {
    this.getjobApi()
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="fialure-no-job-image"
      />
      <h1 className="fialure-no-job-head">Oops! Something Went Wrong</h1>
      <p className="fialure-no-job-para">
        We cannot seem to find the page you are looking for
      </p>
      <button className="btn" type="button" onClick={this.getjobApi}>
        Retry
      </button>
    </div>
  )

  renderSuccess = () => {
    const {jobList} = this.state

    if (jobList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }

    return (
      <ul className="jobs-list un-list">
        {jobList.map(eachItem => (
          <JobCard key={eachItem.id} eachItemDetails={eachItem} />
        ))}
      </ul>
    )
  }

  renderResult = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstant.progress:
        return this.renderLoader()
      case apiStatusConstant.failure:
        return this.renderFailure()
      case apiStatusConstant.success:
        return this.renderSuccess()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-details-container">
        <SearchIcon
          onSearch={this.onSearch}
          onSearchBtnClick={this.onSearchBtnClick}
        />
        {this.renderResult()}
      </div>
    )
  }
}

export default JobDetails
