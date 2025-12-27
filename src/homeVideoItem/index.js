import {Link} from 'react-router-dom'

const VideoItem = props => {
  const {isLightTheme, videoDetails, onClickOnVideoItem} = props
  const {
    channel,
    id,
    title,
    publishedAt,
    thumbnailUrl,
    viewCount,
  } = videoDetails
  const {name, profileImageUrl} = channel
  const onClickVideo = () => {
    onClickOnVideoItem()
  }
  const path = `/videos/${id}`

  return (
    <Link to={path} style={{textDecoration: 'none'}}>
      <li
        style={{
          listStyleType: 'none',
          margin: '10px',
          paddingBotton: '20px',
          height: '300px',
          width: '300px',
          color: isLightTheme ? '#000000' : '#ffffff',
        }}
        onClick={onClickVideo}
      >
        <img height={150} src={thumbnailUrl} alt="video thumbnail" />
        <div style={{display: 'flex'}}>
          <img
            style={{height: '25px', marginTop: '15px', marginRight: '5px'}}
            src={profileImageUrl}
            alt="channel logo"
          />
          <div>
            <p>{title}</p>
            <p>{name}</p>
            <div style={{display: 'flex', marginTop: '0px'}}>
              <p>{viewCount} Views .</p>
              <p>{publishedAt}</p>
            </div>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default VideoItem
