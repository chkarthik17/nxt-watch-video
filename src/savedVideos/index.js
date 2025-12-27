import {Component} from 'react'

class SavedVideos extends Component {
  state = {savedList: []}

  render() {
    const {isLightTheme} = this.props
    const {savedList} = this.state
    // console.log(isLightTheme)
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          width: '100vw',
          backgroundColor: isLightTheme ? '#f9f9f9' : '#0f0f0f',
        }}
      >
        {savedList.length === 0 ? (
          <div>
            <img
              height={200}
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
              alt="no saved videos"
            />
            <h1 style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
              No Saved Videos Found
            </h1>
            <p style={{color: isLightTheme ? '#000000' : '#ffffff'}}>
              Save your videos by clicking a button
            </p>
          </div>
        ) : (
          <h1>Saved Videos</h1>
        )}
      </div>
    )
  }
}

export default SavedVideos
