import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onLogoutBtn = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <div className="header-bg-container">
      <ul className="un-list1">
        <Link to="/" className="link">
          <li>
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="web-logo"
            />
          </li>
        </Link>
      </ul>
      <ul className="un-list1">
        <Link to="/" className="link">
          <li className="li-item">Home</li>
        </Link>
        <Link to="/jobs" className="link">
          <li className="li-item">Jobs</li>
        </Link>
      </ul>
      <button type="button" className="log-out-btn" onClick={onLogoutBtn}>
        Logout
      </button>
    </div>
  )
}

export default withRouter(Header)
