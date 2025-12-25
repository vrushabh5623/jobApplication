import {IoLocation} from 'react-icons/io5'
import {FaToolbox} from 'react-icons/fa'
import {IoIosStar} from 'react-icons/io'
import {Link} from 'react-router-dom'
import './index.css'

const JobCard = props => {
  const {eachItemDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    packagePerAnum,
    location,
    rating,
    title,
    id,
  } = eachItemDetails
  // console.log(employmentTypesListQs)
  return (
    <Link to={`/jobs/${id}`} className="card-link">
      <li className="card-bg-contianer">
        <div className="logo-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="rating-div">
            <h1 className="title">{title}</h1>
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
          <p className="lpa">{packagePerAnum}</p>
        </div>
        <hr />
        <h1 className="description-para">Description</h1>
        <p className="detail-description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
