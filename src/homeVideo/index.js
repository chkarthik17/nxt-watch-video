import {Component} from 'react'
import {FaSearch} from 'react-icons/fa'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import AutoPopup from '../popup'
import VideoItem from '../homeVideoItem'
import FinalVideoItem from '../finalVideoItem'

const sideList = {
  slide1: 'slide1',
  slide2: 'slide2',
}

const apiStatusList = {
  initial: 'INITIAL',
  progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home2 extends Component {
  state = {
    search: '',
    videoList: [],
    apiStatus: apiStatusList.initial,
    slideStatus: sideList.slide1,
  }

  componentDidMount() {
    this.setState({apiStatus: apiStatusList.progress}, this.getThevideos)
  }

  getThevideos = async () => {
    const {search} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${search}`
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const {videos} = data
      const formattedVideosList = videos.map(each => ({
        channel: {
          name: each.channel.name,
          profileImageUrl: each.channel.profile_image_url,
        },
        id: each.id,
        title: each.title,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))
      //  console.log(data)
      this.setState({
        videoList: formattedVideosList,
        apiStatus: apiStatusList.success,
      })
    } else {
      this.setState({apiStatus: apiStatusList.failure})
    }
    //  console.log(response)
  }
  // here you should write the remaining code

  onChangeSearch = e => {
    this.setState({search: e.target.value})
  }

  onClickSearchIcon = () => {
    this.getThevideos()
  }

  onClickRetry = () => {
    this.setState({apiStatus: apiStatusList.progress}, this.getThevideos)
  }

  onClickOnVideoItem = () => {
    const {slideStatus} = this.state
    if (slideStatus === sideList.slide1) {
      this.setState({slideStatus: sideList.slide2})
    } else {
      this.setState({slideStatus: sideList.slide1})
    }
  }

  renderLoaderView = () => (
    <div
      style={{display: 'flex', justifyContent: 'center', marginTop: '100px'}}
    >
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  renderFailureView = () => {
    const {isLightTheme} = this.props
    const failureUrl = isLightTheme
      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
    return (
      <div style={{textAlign: 'center', margin: '20px'}}>
        <img height={200} src={failureUrl} alt="failure view" />
        <h1>Oops! Something Went Wrong</h1>
        <p>We are having some trouble</p>
        <p>Please try again.</p>
        <button
          type="button"
          style={{
            backgroundColor: '#3b82f6',
            color: '#ffffff',
            borderColor: 'transparent',
            padding: '5px',
          }}
          onClick={this.onClickRetry}
        >
          Retry
        </button>
      </div>
    )
  }

  renderSuccesView() {
    const {videoList} = this.state
    const {isLightTheme} = this.props
    return videoList.length === 0 ? (
      <div style={{textAlign: 'center', margin: '100px'}}>
        <img
          height={100}
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          alt="no videos"
        />
        <h1 style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
          No Search Results Found
        </h1>
        <p style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
          Try different key words or remove search filter
        </p>
        <button type="button">Retry</button>
      </div>
    ) : (
      <ul style={{display: 'flex', flexWrap: 'wrap'}}>
        {videoList.map(each => (
          <VideoItem
            key={each.id}
            isLightTheme={isLightTheme}
            videoDetails={each}
            onClickOnVideoItem={this.onClickOnVideoItem}
          />
        ))}
      </ul>
    )
  }

  renderView() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusList.progress:
        return this.renderLoaderView()
      case apiStatusList.failure:
        return this.renderFailureView()
      case apiStatusList.success:
        return this.renderSuccesView()
      default:
        return null
    }
  }

  render() {
    const {isLightTheme} = this.props
    const {search, slideStatus} = this.state
    //  console.log(videoList)
    return (
      <div
        style={{
          backgroundColor: isLightTheme ? '#f9f9f9' : '#181818',
          width: '100vw',
        }}
      >
        {slideStatus === sideList.slide2 ? (
          <FinalVideoItem isLightTheme={isLightTheme} />
        ) : (
          <>
            <AutoPopup />
            <div style={{display: 'flex', margin: '15px'}}>
              <input
                style={{
                  padding: '3px',
                  width: '300px',
                  border: '1px solid #606060',
                }}
                type="search"
                value={search}
                placeholder="Search"
                onChange={this.onChangeSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                style={{
                  borderColor: 'transparent',
                  backgroundColor: 'transparent',
                  width: '60px',
                  height: '30px',
                  border: '1px solid #606060',
                }}
                onClick={this.onClickSearchIcon}
              >
                <FaSearch
                  style={{
                    fontSize: '20px',
                    backgroundColor: 'transparent',
                    color: '#606060',
                  }}
                />
              </button>
            </div>
            {this.renderView()}
          </>
        )}
      </div>
    )
  }
}

export default Home2
