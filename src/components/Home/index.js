import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

class Home extends Component {
  render() {
    return (
      <div className="home-bg-container">
        <Header />
        <div className="home-head-container">
          <h1 className="home-head">
            Find The Job That <br />
            Fits Your Life
          </h1>
          <p className="home-para">
            Millions of people are searching for jobs, salary information,
            <br /> company reviews. Find the job that fits your abilities
            <br />
            <b /> and potential.
          </p>
          <div>
            <Link to="/jobs" className="link">
              <button
                type="button"
                className="log-out-btn home-btn"
                onClick={this.onFindJobsBtn}
              >
                Find Jobs
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }
}
export default Home
