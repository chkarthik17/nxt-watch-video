import {Route, Switch, Redirect} from 'react-router-dom'
import './App.css'

import Login from './login'
import Home from './home'
import ProtectedRoute from './protectedRoute'
import NotFound from './notFound'

// Replace your code here
const App = () => (
  <Switch>
    <Route exact path="/login" component={Login} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute exact path="/videos/:id" component={Home} />
    <ProtectedRoute exact path="/trending" component={Home} />
    <ProtectedRoute exact path="/gaming" component={Home} />
    <ProtectedRoute exact path="/saved-videos" component={Home} />
    <Route path="/not-found" component={NotFound} />
    <Redirect to="/not-found" />
  </Switch>
)
export default App
