import styled from 'styled-components'
import {FaHome, FaFire, FaHeart, FaBookmark} from 'react-icons/fa'

export const HomeNavbar = styled.div`
  background-color: ${props =>
    props.isLightTheme === true ? '#f9f9f9' : '#181818'};
  padding: 25px;
  display: flex;
  justify-content: space-between;
`
export const Navbar = styled.div`
  display: flex;
`
export const NavItem = styled.img`
  margin-right: 20px;
  margin-left: 20px;
`

export const LogoutButton = styled.button`
  background-color: transparent;
  border: 1px solid #4f46e5;
  color: #4f46e5;
  padding: 7px;
`
export const HomeContainer = styled.div`
  display: flex;
  padding-left: 0px;
`

export const HomeIndexSection = styled.div`
  background-color: ${props =>
    props.isLightTheme === true ? '#f9f9f9' : '#181818'};
  height: 100vh;
  width: 250px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const HomeElement = styled.p`
  color: #7e858e;
`

export const StyledHome = styled(FaHome)`
  margin-top: 15px;
  margin-right: 10px;
`

export const StyledFire = styled(FaFire)`
  margin-top: 15px;
  margin-right: 10px;
`

export const StyledHeart = styled(FaHeart)`
  margin-top: 15px;
  margin-right: 10px;
`

export const StyledSaved = styled(FaBookmark)`
  margin-top: 15px;
  margin-right: 10px;
`
