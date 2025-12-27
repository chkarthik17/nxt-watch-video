import {Component} from 'react'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import {Link} from 'react-router-dom'
import {FaSun, FaMoon} from 'react-icons/fa'

import {
  HomeNavbar,
  NavItem,
  Navbar,
  LogoutButton,
  HomeContainer,
  HomeElement,
  HomeIndexSection,
  StyledHome,
  StyledFire,
  StyledHeart,
  StyledSaved,
} from './styledComponents'

import Home2 from '../homeVideo'
import Gaming from '../gaming'
import Trending from '../trending'
import SavedVideos from '../savedVideos'
//  import AutoPopup from '../popup'

const sidebarList = {
  home: 'HOME',
  trending: 'TRENDING',
  gaming: 'GAMING',
  saved: 'SAVED',
}

class Home extends Component {
  state = {isLightTheme: true, sidebarStatus: sidebarList.home}

  onClickChangeTheme = () => {
    this.setState(prevstate => ({isLightTheme: !prevstate.isLightTheme}))
  }

  onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  onClickHome = () => {
    this.setState({sidebarStatus: sidebarList.home})
  }

  onClickTrending = () => {
    this.setState({sidebarStatus: sidebarList.trending})
  }

  onClickGaming = () => {
    this.setState({sidebarStatus: sidebarList.gaming})
  }

  onClickSaved = () => {
    this.setState({sidebarStatus: sidebarList.saved})
  }

  renderSidebarView() {
    const {sidebarStatus, isLightTheme} = this.state
    switch (sidebarStatus) {
      case sidebarList.home:
        return <Home2 data-testid="home" isLightTheme={isLightTheme} />
      case sidebarList.trending:
        return <Trending isLightTheme={isLightTheme} />
      case sidebarList.gaming:
        return <Gaming isLightTheme={isLightTheme} />
      case sidebarList.saved:
        return <SavedVideos isLightTheme={isLightTheme} />
      default:
        return null
    }
  }

  render() {
    //  console.log(this.props)
    const {isLightTheme} = this.state
    const nxtWatchLogo = !isLightTheme
      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
    return (
      <div>
        <HomeNavbar isLightTheme={isLightTheme}>
          <Link to="/">
            <img
              height={30}
              width={100}
              src={nxtWatchLogo}
              alt="website logo"
            />
          </Link>
          <Navbar>
            {isLightTheme ? (
              <button
                type="button"
                data-testid="theme"
                onClick={this.onClickChangeTheme}
                style={{
                  borderColor: 'transparent',
                  backgroundColor: 'transparent',
                }}
              >
                <FaMoon size={29} />
              </button>
            ) : (
              <button
                type="button"
                data-testid="theme"
                onClick={this.onClickChangeTheme}
                style={{
                  borderColor: 'transparent',
                  backgroundColor: 'transparent',
                }}
              >
                <FaSun color="#ffffff" size={29} />
              </button>
            )}
            <NavItem
              height={30}
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <Popup
              modal
              trigger={<LogoutButton type="button">Logout</LogoutButton>}
            >
              {close => (
                <div
                  data-testid="banner"
                  style={{
                    backgroundColor: '#181818',
                    textAlign: 'center',
                    padding: '30px',
                    color: '#ffffff',
                    height: '250px',
                  }}
                >
                  <p style={{fontSize: '35px'}}>
                    Are you sure, you want to logout
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      padding: '15px',
                      justifyContent: 'center',
                    }}
                  >
                    <button
                      type="button"
                      style={{
                        marginRight: '10px',
                        backgroundColor: 'transparent',
                        color: '#7e858e',
                        borderRadius: '5px',
                        padding: '10px',
                      }}
                      onClick={close}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      style={{
                        backgroundColor: '#4f46e5',
                        borderColor: '#4f46e5',
                        borderRadius: '5px',
                        padding: '10px',
                      }}
                      onClick={() => {
                        this.onClickLogout()
                        close()
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </Popup>
          </Navbar>
        </HomeNavbar>
        <HomeContainer>
          <HomeIndexSection isLightTheme={isLightTheme}>
            <div>
              <Link to="/" style={{textDecoration: 'none'}}>
                <HomeContainer
                  style={{paddingLeft: '5px'}}
                  onClick={this.onClickHome}
                  data-testid="home"
                >
                  <StyledHome color="#7e858e" size={20} />
                  <HomeElement data-testid="home">Home</HomeElement>
                </HomeContainer>
              </Link>
              <Link to="/trending" style={{textDecoration: 'none'}}>
                <HomeContainer
                  data-testid="trending"
                  style={{paddingLeft: '5px'}}
                  onClick={this.onClickTrending}
                >
                  <StyledFire color="#7e858e" size={20} />
                  <HomeElement>Trending</HomeElement>
                </HomeContainer>
              </Link>
              <Link to="/gaming" style={{textDecoration: 'none'}}>
                <HomeContainer
                  data-testid="gaming"
                  style={{paddingLeft: '5px'}}
                  onClick={this.onClickGaming}
                >
                  <StyledHeart color="#7e858e" size={20} />
                  <HomeElement>Gaming</HomeElement>
                </HomeContainer>
              </Link>
              <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                <HomeContainer
                  data-testid="savedVideos"
                  style={{paddingLeft: '5px'}}
                  onClick={this.onClickSaved}
                >
                  <StyledSaved color="#7e858e" size={20} />
                  <HomeElement>Saved videos</HomeElement>
                </HomeContainer>
              </Link>
            </div>
            <div>
              <p
                style={{
                  color: isLightTheme ? '#000000' : '#ffffff',
                  fontSize: '30px',
                }}
              >
                CONTACT US
              </p>
              <div
                style={{paddingLeft: '5px', display: 'flex', height: '30px'}}
              >
                <img
                  style={{
                    marginRight: '5px',
                    height: '25px',
                    borderRadius: '10px',
                  }}
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <img
                  style={{
                    marginRight: '5px',
                    height: '25px',
                    borderRadius: '10px',
                  }}
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <img
                  style={{
                    marginRight: '5px',
                    height: '25px',
                    borderRadius: '10px',
                  }}
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </div>
              <p style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
                Enjoy! Now to see your channels and recommendations!
              </p>
            </div>
          </HomeIndexSection>
          {this.renderSidebarView()}
        </HomeContainer>
      </div>
    )
  }
}

export default Home
