import {Link} from 'react-router-dom'

const GamingItem = props => {
  const {videoDetails, isLightTheme, onClickSlide} = props
  const {id, title, thumbnailUrl, viewsCount} = videoDetails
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
        }}
        onClick={onclick}
      >
        <img
          height={350}
          width={200}
          src={thumbnailUrl}
          alt="video thumbnail"
        />
        <p>{title}</p>
        <p>{viewsCount} Watching Worldwide</p>
      </li>
    </Link>
  )
}

export default GamingItem
