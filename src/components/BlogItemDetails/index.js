import {Component} from 'react'

import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

class BlogDetails extends Component {
  state = {list1: {}, ischecking1: true}
  componentDidMount() {
    this.getData1()
  }
  getData1 = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/blogs/${id}`)
    const each = await response.json()
    console.log(each)

    // console.log(data)
    const newdata1 = {
      id: each.id,
      title: each.title,
      imageUrl: each.image_url,
      avatarUrl: each.avatar_url,
      author: each.author,
      topic: each.topic,
      content: each.content,
    }
    this.setState({list1: newdata1, ischecking1: false})
  }
  designlast = () => {
    const {list1} = this.state
    return (
      <div>
        <h1 className="hh">{list1.title}</h1>
        <div className="div3">
          <img src={list1.avatarUrl} alt="avatar" className="logo3" />
          <p className="p">{list1.author}</p>
        </div>
        <img src={list1.imageUrl} alt={list1.title} className="src" />
        <p>{list1.content}</p>
      </div>
    )
  }
  render() {
    const {ischecking1} = this.state
    return (
      <div className="div6">
        {ischecking1 ? (
          <div className="j" data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          this.designlast()
        )}
      </div>
    )
  }
}
export default BlogDetails
