import './App.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
class App extends Component {
  state = {
    web: '',
    user: '',
    password: '',
    list: [],
    search: '',
    count: '',
    check: false,
  }

  addPassword = event => {
    event.preventDefault()
    const {web, user, password} = this.state
    if (web.trim() === '' || user.trim() === '' || password.trim() === '') {
      return null
    }
    const newobj = {
      id: uuidv4(),
      website: web,
      username: user,
      password: password,
    }
    this.setState(prev => ({
      list: [...prev.list, newobj],
      web: '',
      user: '',
      password: '',
    }))
  }
  input1 = event => {
    const y = event.target.value
    this.setState({web: y})
  }

  input2 = event => {
    const y = event.target.value
    this.setState({user: y})
  }

  input3 = event => {
    const y = event.target.value
    this.setState({password: y})
  }

  search = event => {
    const y = event.target.value
    this.setState({search: y})
  }
  form = () => {
    const {web, user, password} = this.state
    return (
      <form className="div2" onSubmit={this.addPassword}>
        <div className="div4">
          <h1 className="h2">Add New Password</h1>
          <div className="inputdiv">
            <div className="imgdiv">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                className="logo3"
                alt="website"
              />
            </div>
            <input
              type="text"
              className="input1"
              placeholder="Enter Website"
              onChange={this.input1}
              value={web}
            />
          </div>
          <div className="inputdiv">
            <div className="imgdiv">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                className="logo3"
                alt="username"
              />
            </div>
            <input
              type="text"
              className="input1"
              placeholder="Enter Username"
              onChange={this.input2}
              value={user}
            />
          </div>
          <div className="inputdiv">
            <div className="imgdiv">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                className="logo3"
                alt="password"
              />
            </div>
            <input
              type="password"
              className="input1"
              placeholder="Enter Password"
              onChange={this.input3}
              value={password}
            />
          </div>
          <div className="divbutton">
            <button className="button1" type="submit">
              Add
            </button>
          </div>
        </div>
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png "
            className="logo2"
          />
        </div>
      </form>
    )
  }
  Changecolor = () => {
    this.setState(prev => ({
      check: !prev.check,
    }))
  }
  deletea = id => {
    const {list} = this.state
    const o = list.filter(each => each.id !== id)
    this.setState({list: o})
  }
  ll = () => {
    const {list, search, check, web} = this.state
    const fill = list.filter(each =>
      each.username.toLowerCase().includes(search.toLowerCase()),
    )

    return (
      <div className="div3">
        <div className="pre">
          <h1 className="h4">
            Your Passwords <span className="h">{list.length}</span>
          </h1>
          <div className="inputdiv1">
            <div className="imgdiv1">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                className="logo3"
                alt="search"
              />
            </div>
            <input
              type="text"
              className="input4"
              placeholder="Search"
              onChange={this.search}
              value={search}
            />
          </div>
        </div>
        <hr className="hr" />

        <div className="f">
          <input
            type="checkbox"
            className="b"
            id="id"
            onClick={this.Changecolor}
          />
          <label className="HH" htmlFor="id">
            Show passwords
          </label>
        </div>
        {list.length === 0 && (
          <div className="divv">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              className="logo4"
              alt="no password"
            />
            <p className="h5">No Passwords</p>
          </div>
        )}

        <ul className="ul">
          {fill.map(each => {
            const j = each.website ? each.website[0].toUpperCase() : ''
            return (
              <li key={each.id} className="li">
                <div className="p">
                  <h1 className="ppp">{j}</h1>

                  <div>
                    <h1 className="hh">{each.username}</h1>
                    <h1 className="hh">{each.website}</h1>
                    {check ? (
                      <h1 className="hh">{each.password}</h1>
                    ) : (
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png "
                        alt="stars"
                        className="logo6"
                      />
                    )}
                  </div>
                </div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                  alt="delete"
                  className="logo7"
                  onClick={() => this.deletea(each.id)}
                />
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
  render() {
    return (
      <div className="div1">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png "
          alt="app logo"
          className="applogo"
        />
        {this.form()}
        {this.ll()}
      </div>
    )
  }
}

export default App
// <div className="div3">
//   <div className="pre">
//     <h1 className="h4">
//       Your password <span className="h">{list.length}</span>
//     </h1>
//     <div className="inputdiv1">
//       <div className="imgdiv1">
//         <img
//           src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
//           className="logo3"
//           alt="search"
//         />
//       </div>
//       <input
//         type="text"
//         className="input4"
//         placeholder="Search"
//         onChange={this.search}
//       />
//     </div>
//   </div>
//   <hr className="hr" />
//   {list.length === 0 ? (
//     <div className="divv">
//       <img
//         src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
//         className="logo4"
//         alt="no password"
//       />
//       <p className="h5">No Passwords</p>
//     </div>
//   ) : null}
//   <ul className="ul">
//     {fill.map(each => (
//       <li key={each.id} className="li">
//         <h1 className="hh">{each.username}</h1>
//         <h1 className="hh">{each.website}</h1>
//         <h1 className="hh">{each.password}</h1>
//       </li>
//     ))}
//   </ul>
// </div>
