import {Link} from 'react-router-dom'
import './index.css'
const BlogItem = props => {
  const {dataList} = props
  const {id, title, imageUrl, author, avatarUrl, topic} = dataList
  return (
    <Link to={`/blogs/${id}`} className="link">
      <div className="div2">
        <img src={imageUrl} className="logo2" alt={`item${id}`} />
        <div className="div4">
          <h1 className="h2">{topic}</h1>
          <h1 className="h1">{title}</h1>
          <div className="div3">
            <img src={avatarUrl} alt={`avatar${id}`} className="logo3" />
            <p className="p">{author}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
export default BlogItem
