import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {withRouter} from 'react-router-dom'

import FinalVideoItem from '../finalVideoItem'
import TrendingItem from '../trendingItem'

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

class Trending extends Component {
  state = {
    trendingList: [],
    slideStatus: sideList.slide1,
    apiStatus: apiStatusList.initial,
  }

  componentDidMount() {
    this.setState(
      {apiStatus: apiStatusList.progress},
      this.getTheTrendingvideos,
    )
  }

  getTheTrendingvideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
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
      //  console.log(data)
      const {videos} = data
      const formattedData = videos.map(each => ({
        id: each.id,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewsCount: each.view_count,
        publishedAt: each.published_at,
        channel: {
          name: each.channel.name,
          profileImageUrl: each.channel.profile_image_url,
        },
      }))
      this.setState({
        trendingList: [...formattedData],
        apiStatus: apiStatusList.success,
      })
    } else {
      this.setState({apiStatus: apiStatusList.failure})
    }
  }

  onClickRetry = () => {
    this.setState(
      {apiStatus: apiStatusList.progress},
      this.getTheTrendingvideos,
    )
  }

  onClickSlide = () => {
    const {slideStatus} = this.state
    if (slideStatus === sideList.slide1) {
      this.setState({slideStatus: sideList.slide2})
    } else {
      this.setState({slideStatus: sideList.slide1})
    }
  }

  renderLoaderView = () => (
    <div
      data-testid="loader"
      style={{display: 'flex', justifyContent: 'center', marginTop: '100px'}}
    >
      <div className="loader-container">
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

  renderSuccesView = () => {
    const {trendingList} = this.state
    const {isLightTheme} = this.props
    return (
      <ul>
        {trendingList.map(each => (
          <TrendingItem
            key={each.id}
            videoDetails={each}
            isLightTheme={isLightTheme}
            onClickSlide={this.onClickSlide}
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
    const {slideStatus} = this.state
    //  console.log(this.props)
    return (
      <div
        style={{
          backgroundColor: isLightTheme ? '#f9f9f9' : '#0f0f0f',
          width: '100vw',
        }}
      >
        {slideStatus === sideList.slide1 ? (
          <>
            <h1 style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
              Trending
            </h1>
            {this.renderView()}
          </>
        ) : (
          <FinalVideoItem isLightTheme={isLightTheme} />
        )}
      </div>
    )
  }
}

export default withRouter(Trending)
