import {Link} from 'react-router-dom'

const TrendingItem = props => {
  const {videoDetails, isLightTheme, onClickSlide} = props
  const {
    id,
    title,
    thumbnailUrl,
    viewsCount,
    publishedAt,
    channel,
  } = videoDetails
  const {name} = channel
  const path = `/videos/${id}`
  const onclick = () => {
    onClickSlide()
  }
  return (
    <Link to={path} style={{textDecoration: 'none'}}>
      <li
        style={{
          listStyleType: 'none',
          margin: '15px',
          color: isLightTheme ? '#000000' : '#ffffff',
          display: 'flex',
        }}
        onClick={onclick}
      >
        <img
          height={150}
          width={300}
          src={thumbnailUrl}
          alt="video thumbnail"
        />
        <div style={{marginLeft: '15px'}}>
          <p>{title}</p>
          <p>{name}</p>
          <div style={{display: 'flex'}}>
            <p>{viewsCount} Views</p>
            <p style={{marginLeft: '5px'}}>{publishedAt}</p>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default TrendingItem
