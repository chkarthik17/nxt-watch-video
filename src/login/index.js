import {Component} from 'react'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    isFailure: false,
    errorMsg: '',
    isChecked: false,
  }

  onChangeUsername = e => {
    this.setState({username: e.target.value})
  }

  onChangePassword = e => {
    this.setState({password: e.target.value})
  }

  onChangeCheckbox = () => {
    this.setState(prevstate => ({isChecked: !prevstate.isChecked}))
  }

  onClickSubmit = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const url = 'https://apis.ccbp.in/login'
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      //  const {jwt_token} = data
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      //  const {error_msg} = data
      const msg = data.error_msg
      this.setState({isFailure: true, errorMsg: msg})
    }
  }

  renderUsername = () => {
    const {username} = this.state
    return (
      <>
        <label htmlFor="username" className="login-label">
          USERNAME{' '}
        </label>{' '}
        <br />
        <input
          type="text"
          id="username"
          value={username}
          onChange={this.onChangeUsername}
          placeholder="Username"
          className="login-input"
        />{' '}
        <br />
      </>
    )
  }

  renderPassword = () => {
    const {password, isChecked} = this.state
    const showPassword = isChecked ? 'text' : 'password'
    return (
      <>
        <label htmlFor="password" className="login-label">
          PASSWORD{' '}
        </label>{' '}
        <br />
        <input
          type={showPassword}
          id="password"
          value={password}
          onChange={this.onChangePassword}
          placeholder="Password"
          className="login-input"
        />{' '}
        <br />
      </>
    )
  }

  render() {
    const {isFailure, errorMsg, isChecked} = this.state
    //  console.log(this.props)

    return (
      <div className="login-background">
        <div className="login-bg2">
          <div className="login-logo">
            <img
              height={30}
              width={100}
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="website logo"
            />
          </div>
          <form className="login-form" onSubmit={this.onClickSubmit}>
            {this.renderUsername()}
            {this.renderPassword()}
            <input
              type="checkbox"
              id="checkbox"
              className="login-checkbox"
              checked={isChecked}
              onChange={this.onChangeCheckbox}
            />
            <label htmlFor="checkbox" className="login-label">
              Show Password
            </label>{' '}
            <br />
            <button
              type="submit"
              className="login-button"
              style={{color: '#ffffff'}}
            >
              Login
            </button>
            {isFailure && <p className="login-errmsg">{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default Login
