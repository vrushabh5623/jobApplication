import {Component} from 'react'
import {IoIosStar} from 'react-icons/io'
import {IoLocation} from 'react-icons/io5'
import {FaToolbox, FaExternalLinkAlt} from 'react-icons/fa'
import Cookies from 'js-cookie'
import Header from '../Header'
import SimilarJobs from '../SimilarJobs'
import Skills from '../Skills'
import './index.css'

class DetailDiscription extends Component {
  state = {
    jobDetailList: {},
    similarJobList: [],
    lifeAtCompanyList: {},
    skillsList: [],
  }

  componentDidMount() {
    this.getdetailApi()
  }

  getdetailApi = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const api = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(api, options)
    if (response.ok === true) {
      const data = await response.json()
      // console.log(data)
      const updateData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        packagePerAnnum: data.job_details.package_per_annum,
        location: data.job_details.location,
        rating: data.job_details.rating,
        title: data.job_details.title,
      }
      const updateSimilarData = data.similar_jobs.map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      const updatelifeatComapanyList = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }
      const updateSkill = data.job_details.skills.map(eachItem => ({
        imageUrl: eachItem.image_url,
        name: eachItem.name,
      }))
      this.setState({
        jobDetailList: updateData,
        similarJobList: updateSimilarData,
        lifeAtCompanyList: updatelifeatComapanyList,
        skillsList: updateSkill,
      })
    }
  }

  render() {
    const {
      jobDetailList,
      similarJobList,
      lifeAtCompanyList,
      skillsList,
    } = this.state
    return (
      <div className="detail-bg-container">
        <div>
          <Header />
          <div className="detail-card">
            <div>
              <div className="logo-container">
                <img
                  src={jobDetailList.companyLogoUrl}
                  alt="job details company logo"
                  className="company-logo"
                />
                <div className="rating-div">
                  <h1 className="title">{jobDetailList.title}</h1>
                  <div className="rating-container">
                    <IoIosStar className="star-icon" />
                    <p className="rating">{jobDetailList.rating}</p>
                  </div>
                </div>
              </div>
              <div className="icons-main-container">
                <div className="icon-flex">
                  <div className="icon-container">
                    <IoLocation className="icon" />
                    <p className="location">{jobDetailList.location}</p>
                  </div>
                  <div className="icon-container">
                    <FaToolbox className="icon" />
                    <p className="location">{jobDetailList.employmentType}</p>
                  </div>
                </div>
                <p className="lpa">{jobDetailList.packagePerAnnum}</p>
              </div>
              <hr />
              <div className="href-container">
                <h1 className="description-para">Description</h1>
                <a
                  className="visit-logo"
                  href={jobDetailList.companyWebsiteUrl}
                >
                  Visit <FaExternalLinkAlt />
                </a>
              </div>

              <p className="detail-description">
                {jobDetailList.jobDescription}
              </p>
            </div>

            {/* ===============================================Skill Page ====================================================== */}
            <div>
              <h1 className="skill-title title">Skills</h1>
              <ul className="skill-container">
                {skillsList.map(eachItem => (
                  <Skills skillsDetails={eachItem} key={eachItem.name} />
                ))}
              </ul>
            </div>
            <div>
              <h1 className="title">Life at Company</h1>
              <div className="discription-image-container">
                <p className="detail-description">
                  {lifeAtCompanyList.description}
                </p>
                <img
                  src={lifeAtCompanyList.imageUrl}
                  alt="life at comapny"
                  className="life-image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ==============================================      SIMILAR JOBS=========================================== */}
        <div>
          <h1 className="title similar-title">Similar Jobs</h1>
          <ul className="similar-main-container">
            {similarJobList.map(eachItem => (
              <SimilarJobs eachSimilaraData={eachItem} key={eachItem.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default DetailDiscription
