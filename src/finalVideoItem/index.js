import {withRouter} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {AiOutlineLike, AiOutlineDislike, AiOutlineSave} from 'react-icons/ai'

const apiStatusList = {
  initial: 'INITIAL',
  progress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class FinalVideoItem extends Component {
  state = {
    apiStatus: apiStatusList.initial,
    videoDetails: '',
    isLike: 'false',
    isDislike: 'false',
    isSave: 'false',
  }

  componentDidMount() {
    this.setState({apiStatus: apiStatusList.progress}, this.getVideoItemDetails)
  }

  getVideoItemDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')
    // change the url.
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/videos/${id}`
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
      //  const {video_details} = data
      //  const {channel} = video_details
      const videoData = data.video_details
      const formattedDetails = {
        channelData: {
          name: videoData.channel.name,
          profileImageUrl: videoData.channel.profile_image_url,
          subscribersCount: videoData.channel.subscriber_count,
        },
        description: videoData.description,
        id: videoData.id,
        title: videoData.title,
        publishedAt: videoData.published_at,
        thumbnailUrl: videoData.thumbnail_url,
        videoUrl: videoData.video_url,
        viewCount: videoData.view_count,
      }
      // console.log(formattedDetails)
      this.setState({
        videoDetails: formattedDetails,
        apiStatus: apiStatusList.success,
      })
    } else {
      this.setState({apiStatus: apiStatusList.failure})
    }
  }

  onClickRetry = () => {
    this.setState({apiStatus: apiStatusList.progress}, this.getThevideos)
  }

  onClickLike = () => {
    this.setState(prev => ({isLike: !prev.isLike, isDislike: false}))
  }

  onClickDislike = () => {
    this.setState(prev => ({isDislike: !prev.isDislike, isLike: false}))
  }

  onClickSave = () => {
    this.setState(prev => ({isSave: !prev.isSave}))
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

  renderSuccesView = () => {
    const {videoDetails, isDislike, isLike, isSave} = this.state
    const {isLightTheme} = this.props

    const {
      channelData,
      description,
      title,
      publishedAt,
      videoUrl,
      viewCount,
    } = videoDetails
    const {name, profileImageUrl, subscribersCount} = channelData
    //  console.log(channelData)
    //  const videoUrl1 = `${videoUrl}?autoplay=0&mute=1&loop=1&controls=0&showinfo=0&modestbranding=1`
    const value = videoUrl.split('=')[1]
    const url1 = `https://www.youtube.com/embed/${value}`
    const saveText = isSave ? 'Saved' : 'Save'
    return (
      <div className="relative overflow-hidden" style={{margin: '20px'}}>
        <iframe
          style={{height: '500px', width: '80vw'}}
          className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none"
          src={url1}
          title="YouTube video background"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        />
        <div>
          <p
            style={{
              fontSize: '30px',
              color: isLightTheme ? 'Black' : '#ffffff',
            }}
          >
            {title}
          </p>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <ul style={{display: 'flex'}}>
              <li style={{listStyleType: 'none'}}>{viewCount} views</li>
              <li style={{marginLeft: '20px'}}>{publishedAt}</li>
            </ul>
            <div style={{display: 'flex'}}>
              <div style={{display: 'flex'}}>
                <AiOutlineLike
                  style={{
                    marginTop: '15px',
                    color: !isLike ? '#2563eb' : '#64748b',
                  }}
                />
                <button
                  type="button"
                  style={{
                    display: 'flex',
                    marginTop: '10px',
                    borderColor: 'transparent',
                    backgroundColor: 'transparent',
                    color: !isLike ? '#2563eb' : '#64748b',
                  }}
                  onClick={this.onClickLike}
                >
                  Like
                </button>
              </div>
              <div style={{display: 'flex'}}>
                <AiOutlineDislike
                  style={{
                    marginTop: '15px',
                    color: !isDislike ? '#2563eb' : '#64748b',
                  }}
                />
                <button
                  type="button"
                  style={{
                    display: 'flex',
                    marginTop: '10px',
                    borderColor: 'transparent',
                    backgroundColor: 'transparent',
                    color: !isDislike ? '#2563eb' : '#64748b',
                  }}
                  onClick={this.onClickDislike}
                >
                  Dislike
                </button>
              </div>
              <div style={{display: 'flex'}}>
                <AiOutlineSave
                  style={{
                    marginTop: '15px',
                    color: !isSave ? '#2563eb' : '#64748b',
                  }}
                />
                <button
                  type="button"
                  onClick={this.onClickSave}
                  style={{
                    display: 'flex',
                    marginTop: '10px',
                    borderColor: 'transparent',
                    backgroundColor: 'transparent',
                    color: !isSave ? '#2563eb' : '#64748b',
                  }}
                >
                  {saveText}
                </button>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div>
          <div style={{display: 'flex', color: '#64748b'}}>
            <img
              height={40}
              styel={{marginTop: '25px', marginRight: '5px'}}
              src={profileImageUrl}
              alt="channel logo"
            />
            <div>
              <p>{name}</p>
              <p>{subscribersCount}</p>
            </div>
          </div>
          <p style={{color: '#64748b'}}>{description}</p>
        </div>
      </div>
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
    //  console.log(this.props)
    return this.renderView()
  }
}

export default withRouter(FinalVideoItem)
