import {Redirect} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    isError: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 3})
    history.replace('/')
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const loginUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(loginUrl, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({
        errorMsg: data.error_msg,
        isError: true,
      })
    }
  }

  renderUsername = () => {
    const {username} = this.state
    return (
      <div className="username-container">
        <label htmlFor="username" className="user-label">
          USERNAME
        </label>
        <br />
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter your username"
          className="user-input"
          value={username}
          onChange={this.onChangeUsername}
        />
      </div>
    )
  }

  renderPassword = () => {
    const {password} = this.state
    return (
      <div className="username-container">
        <label htmlFor="password" className="user-label">
          PASSWORD
        </label>
        <br />
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your username"
          className="user-input"
          value={password}
          onChange={this.onChangePassword}
        />
      </div>
    )
  }

  render() {
    const {errorMsg, isError} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg-container">
        <form className="form-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
          <div>
            {this.renderUsername()}
            {this.renderPassword()}
            <button className="login-btn" type="submit">
              Login
            </button>
            {isError ? <p className="user-error-para">*{errorMsg}</p> : null}
          </div>
        </form>
      </div>
    )
  }
}

export default Login
