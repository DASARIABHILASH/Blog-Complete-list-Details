// Write your JS code here
import {Component} from 'react'
import BlogItem from '../BlogItem'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './index.css'
class BlogList extends Component {
  state = {list: [], ischecking: true}
  componentDidMount() {
    this.getData()
  }
  getData = async () => {
    const response = await fetch('https://apis.ccbp.in/blogs')
    const data = await response.json()
    // console.log(data)
    const newdata = data.map(each => ({
      id: each.id,
      title: each.title,
      imageUrl: each.image_url,
      avatarUrl: each.avatar_url,
      author: each.author,
      topic: each.topic,
    }))
    this.setState({list: newdata, ischecking: false})
  }
  render() {
    const {list, ischecking} = this.state
    console.log(list)
    return (
      <div className="div1">
        {ischecking ? (
          <div className="j" data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          list.map(each => <BlogItem key={each.id} dataList={each} />)
        )}
      </div>
    )
  }
}
export default BlogList
