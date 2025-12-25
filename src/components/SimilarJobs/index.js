import {IoIosStar} from 'react-icons/io'
import {IoLocation} from 'react-icons/io5'
import {FaToolbox} from 'react-icons/fa'
// import Cookies from 'js-cookie'

import './index.css'

const SimilarJobs = props => {
  const {eachSimilaraData} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = eachSimilaraData
  return (
    <li className="similar-bg-container">
      <div>
        <div className="similar-container">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="similar-logo"
          />
          <div className="similar-job-head-container">
            <h1 className="similar-job-title">{title}</h1>
            <div className="rating-container">
              <IoIosStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="icons-main-container">
          <div className="icon-flex">
            <div className="icon-container">
              <IoLocation className="icon" />
              <p className="location">{location}</p>
            </div>
            <div className="icon-container">
              <FaToolbox className="icon" />
              <p className="location">{employmentType}</p>
            </div>
          </div>
        </div>
        <hr />
        <p className="description-para">Description</p>
        <p className="detail-description">{jobDescription}</p>
      </div>
    </li>
  )
}

export default SimilarJobs
