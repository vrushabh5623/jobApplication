import Header from '../Header'
import './index.css'

const NotFound = () => (
  <>
    <Header />
    <div className="not-bg-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not found"
        className="failure-view"
      />
      <h1 className="not-head">Page Not Found</h1>
      <p className="not-para">
        we&apos;re sorry, the page you requested could not be found
      </p>
    </div>
  </>
)

export default NotFound
